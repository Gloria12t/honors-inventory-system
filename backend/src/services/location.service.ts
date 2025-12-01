import pool from '../config/database';
import { Location } from '../types';

export class LocationService {
  // Get all locations
  async getAllLocations(): Promise<Location[]> {
    const query = `
      SELECT id, room_name, building_type
      FROM locations
      ORDER BY building_type, room_name
    `;
    
    const result = await pool.query(query);
    return result.rows;
  }

  // Get single location by ID
  async getLocationById(id: number): Promise<Location | null> {
    const query = `
      SELECT id, room_name, building_type
      FROM locations
      WHERE id = $1
    `;
    
    const result = await pool.query(query, [id]);
    return result.rows[0] || null;
  }

  // Check if location exists
  async locationExists(id: number): Promise<boolean> {
    const query = 'SELECT id FROM locations WHERE id = $1';
    const result = await pool.query(query, [id]);
    return result.rows.length > 0;
  }

  // NEW: Find location by room_name and building_type
  async findLocationByRoomAndType(room_name: string, building_type: string): Promise<Location | null> {
    const query = `
      SELECT id, room_name, building_type
      FROM locations
      WHERE room_name = $1 AND building_type = $2
    `;
    
    const result = await pool.query(query, [room_name, building_type]);
    return result.rows[0] || null;
  }

  // NEW: Create new location
  async createLocation(room_name: string, building_type: string): Promise<Location> {
    const query = `
      INSERT INTO locations (room_name, building_type)
      VALUES ($1, $2)
      RETURNING id, room_name, building_type
    `;
    
    const result = await pool.query(query, [room_name, building_type]);
    return result.rows[0];
  }

  // NEW: Get or create location (useful for transfer)
  async getOrCreateLocation(room_name: string, building_type: string): Promise<Location> {
    // Check if location exists
    const existing = await this.findLocationByRoomAndType(room_name, building_type);
    
    if (existing) {
      return existing;
    }
    
    // Create if doesn't exist
    return this.createLocation(room_name, building_type);
  }
}

export default new LocationService();