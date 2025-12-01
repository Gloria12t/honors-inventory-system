export interface Equipment {
  id: number;
  model: string;
  equipment_type: string;
  location_id: number;
  room_name: string;
  building_type: 'Classroom' | 'Office' | 'Warehouse';
}

export interface Location {
  id: number;
  room_name: string;
  building_type: 'Classroom' | 'Office' | 'Warehouse';
}

export interface CreateEquipmentDTO {
  model: string;
  equipment_type: string;
  room_name?: string;
  building_type?: 'Classroom' | 'Office' | 'Warehouse';
}

export interface UpdateEquipmentDTO {
  model?: string;
  equipment_type?: string;
}

export interface TransferEquipmentDTO {
  room_name: string;
  building_type: 'Classroom' | 'Office' | 'Warehouse';
}