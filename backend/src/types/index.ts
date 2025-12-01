export interface Equipment {
  id: number;
  model: string;
  equipment_type: string;
  location_id: number;
}

export interface Location {
  id: number;
  room_name: string;
  building_type: 'Classroom' | 'Office' | 'Warehouse';
}

export interface EquipmentWithLocation extends Equipment {
  room_name: string;
  building_type: string;
}

export interface CreateEquipmentDTO {
  model: string;
  equipment_type: string;
}

export interface UpdateEquipmentDTO {
  model?: string;
  equipment_type?: string;
}

export interface TransferEquipmentDTO {
  location_id: number;
}