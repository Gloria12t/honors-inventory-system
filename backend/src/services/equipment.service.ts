import pool from '../config/database';
import { 
  Equipment, 
  EquipmentWithLocation, 
  CreateEquipmentDTO, 
  UpdateEquipmentDTO 
} from '../types';

export class EquipmentService {
  // Get all equipment with location details
  async getAllEquipment(): Promise<EquipmentWithLocation[]> {
    const query = `
      SELECT 
        e.id,
        e.model,
        e.equipment_type,
        e.location_id,
        l.room_name,
        l.building_type
      FROM equipment e
      JOIN locations l ON e.location_id = l.id
      ORDER BY e.id
    `;
    
    const result = await pool.query(query);
    return result.rows;
  }

  // Get single equipment by ID with location details
  async getEquipmentById(id: number): Promise<EquipmentWithLocation | null> {
    const query = `
      SELECT 
        e.id,
        e.model,
        e.equipment_type,
        e.location_id,
        l.room_name,
        l.building_type
      FROM equipment e
      JOIN locations l ON e.location_id = l.id
      WHERE e.id = $1
    `;
    
    const result = await pool.query(query, [id]);
    return result.rows[0] || null;
  }

  // Create new equipment (auto-assign to warehouse)
  async createEquipment(data: CreateEquipmentDTO): Promise<EquipmentWithLocation> {
    // First, get the warehouse location
    const warehouseQuery = `
      SELECT id FROM locations 
      WHERE building_type = 'Warehouse' 
      LIMIT 1
    `;
    const warehouseResult = await pool.query(warehouseQuery);
    
    if (warehouseResult.rows.length === 0) {
      throw new Error('Warehouse location not found');
    }
    
    const warehouseId = warehouseResult.rows[0].id;
    
    // Insert the equipment
    const insertQuery = `
      INSERT INTO equipment (model, equipment_type, location_id)
      VALUES ($1, $2, $3)
      RETURNING id
    `;
    
    const insertResult = await pool.query(insertQuery, [
      data.model,
      data.equipment_type,
      warehouseId
    ]);
    
    const newEquipmentId = insertResult.rows[0].id;
    
    // Return the created equipment with location details
    const equipment = await this.getEquipmentById(newEquipmentId);
    
    if (!equipment) {
      throw new Error('Failed to retrieve created equipment');
    }
    
    return equipment;
  }

  // Update equipment details (model and/or equipment_type)
  async updateEquipment(id: number, data: UpdateEquipmentDTO): Promise<EquipmentWithLocation | null> {
    const updates: string[] = [];
    const values: any[] = [];
    let paramCount = 1;

    if (data.model !== undefined) {
      updates.push(`model = $${paramCount}`);
      values.push(data.model);
      paramCount++;
    }

    if (data.equipment_type !== undefined) {
      updates.push(`equipment_type = $${paramCount}`);
      values.push(data.equipment_type);
      paramCount++;
    }

    if (updates.length === 0) {
      return this.getEquipmentById(id);
    }

    values.push(id);

    const query = `
      UPDATE equipment
      SET ${updates.join(', ')}
      WHERE id = $${paramCount}
      RETURNING id
    `;

    const result = await pool.query(query, values);

    if (result.rows.length === 0) {
      return null;
    }

    return this.getEquipmentById(id);
  }

  // Transfer equipment to a new location
  async transferEquipment(id: number, locationId: number): Promise<EquipmentWithLocation | null> {
    const query = `
      UPDATE equipment
      SET location_id = $1
      WHERE id = $2
      RETURNING id
    `;

    const result = await pool.query(query, [locationId, id]);

    if (result.rows.length === 0) {
      return null;
    }

    return this.getEquipmentById(id);
  }

  // Delete equipment
  async deleteEquipment(id: number): Promise<boolean> {
    const query = 'DELETE FROM equipment WHERE id = $1';
    const result = await pool.query(query, [id]);
    return result.rowCount !== null && result.rowCount > 0;
  }
}

export default new EquipmentService();