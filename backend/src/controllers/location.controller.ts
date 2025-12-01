import { Request, Response } from 'express';
import locationService from '../services/location.service';

export class LocationController {
  // GET /api/locations
  async getAll(req: Request, res: Response): Promise<void> {
    try {
      const locations = await locationService.getAllLocations();
      res.json(locations);
    } catch (error) {
      console.error('Error getting locations:', error);
      res.status(500).json({ error: 'Failed to retrieve locations' });
    }
  }

  // GET /api/locations/:id
  async getById(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);

      if (isNaN(id)) {
        res.status(400).json({ error: 'Invalid location ID' });
        return;
      }

      const location = await locationService.getLocationById(id);

      if (!location) {
        res.status(404).json({ error: 'Location not found' });
        return;
      }

      res.json(location);
    } catch (error) {
      console.error('Error getting location by ID:', error);
      res.status(500).json({ error: 'Failed to retrieve location' });
    }
  }

  // NEW: POST /api/locations
  async create(req: Request, res: Response): Promise<void> {
    try {
      const { room_name, building_type } = req.body;

      // Validation
      if (!room_name || !building_type) {
        res.status(400).json({ error: 'Room name and building type are required' });
        return;
      }

      if (typeof room_name !== 'string' || typeof building_type !== 'string') {
        res.status(400).json({ error: 'Room name and building type must be strings' });
        return;
      }

      // Validate building_type
      const validTypes = ['Classroom', 'Office', 'Warehouse'];
      if (!validTypes.includes(building_type)) {
        res.status(400).json({ 
          error: 'Building type must be one of: Classroom, Office, Warehouse' 
        });
        return;
      }

      // Check if location already exists
      const existing = await locationService.findLocationByRoomAndType(
        room_name.trim(), 
        building_type
      );

      if (existing) {
        res.status(409).json({ 
          error: 'Location already exists',
          location: existing
        });
        return;
      }

      const location = await locationService.createLocation(
        room_name.trim(),
        building_type
      );

      res.status(201).json(location);
    } catch (error) {
      console.error('Error creating location:', error);
      res.status(500).json({ error: 'Failed to create location' });
    }
  }
}

export default new LocationController();