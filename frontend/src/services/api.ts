import axios from 'axios';
import type { Equipment, Location, CreateEquipmentDTO, UpdateEquipmentDTO, TransferEquipmentDTO } from '../types';

const API_BASE_URL = '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Equipment API calls
export const equipmentAPI = {
  getAll: async (): Promise<Equipment[]> => {
    const response = await api.get('/equipment');
    return response.data;
  },

  getById: async (id: number): Promise<Equipment> => {
    const response = await api.get(`/equipment/${id}`);
    return response.data;
  },

  create: async (data: CreateEquipmentDTO): Promise<Equipment> => {
    // If location is provided, first get/create the location
    if (data.room_name && data.building_type) {
      const location = await locationAPI.getOrCreate(data.room_name, data.building_type);
      
      // Create equipment with specific location
      const response = await api.post('/equipment', {
        model: data.model,
        equipment_type: data.equipment_type,
      });
      
      const equipment = response.data;
      
      // Transfer to the specified location if not warehouse
      if (location.building_type !== 'Warehouse') {
        return await equipmentAPI.transfer(equipment.id, {
          room_name: data.room_name,
          building_type: data.building_type,
        });
      }
      
      return equipment;
    }
    
    // Default: create in warehouse
    const response = await api.post('/equipment', {
      model: data.model,
      equipment_type: data.equipment_type,
    });
    return response.data;
  },

  update: async (id: number, data: UpdateEquipmentDTO): Promise<Equipment> => {
    const response = await api.put(`/equipment/${id}`, data);
    return response.data;
  },

  transfer: async (id: number, data: TransferEquipmentDTO): Promise<Equipment> => {
    const response = await api.patch(`/equipment/${id}/transfer`, data);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/equipment/${id}`);
  },
};

// Location API calls
export const locationAPI = {
  getAll: async (): Promise<Location[]> => {
    const response = await api.get('/locations');
    return response.data;
  },

  getById: async (id: number): Promise<Location> => {
    const response = await api.get(`/locations/${id}`);
    return response.data;
  },

  create: async (room_name: string, building_type: string): Promise<Location> => {
    const response = await api.post('/locations', { room_name, building_type });
    return response.data;
  },

  getOrCreate: async (room_name: string, building_type: string): Promise<Location> => {
    try {
      return await locationAPI.create(room_name, building_type);
    } catch (error: any) {
      // If location already exists (409 conflict), that's okay
      if (error.response?.status === 409 && error.response?.data?.location) {
        return error.response.data.location;
      }
      throw error;
    }
  },
};

export default api;