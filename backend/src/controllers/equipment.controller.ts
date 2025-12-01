import { Request, Response } from 'express';
import equipmentService from '../services/equipment.service';
import locationService from '../services/location.service';

export class EquipmentController {
  // GET /api/equipment
  async getAll(req: Request, res: Response): Promise<void> {
    try {
      const equipment = await equipmentService.getAllEquipment();
      res.json(equipment);
    } catch (error) {
      console.error('Error getting equipment:', error);
      res.status(500).json({ error: 'Failed to retrieve equipment' });
    }
  }

  // GET /api/equipment/:id
  async getById(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);

      if (isNaN(id)) {
        res.status(400).json({ error: 'Invalid equipment ID' });
        return;
      }

      const equipment = await equipmentService.getEquipmentById(id);

      if (!equipment) {
        res.status(404).json({ error: 'Equipment not found' });
        return;
      }

      res.json(equipment);
    } catch (error) {
      console.error('Error getting equipment by ID:', error);
      res.status(500).json({ error: 'Failed to retrieve equipment' });
    }
  }

  // POST /api/equipment
  async create(req: Request, res: Response): Promise<void> {
    try {
      const { model, equipment_type } = req.body;

      // Validation
      if (!model || !equipment_type) {
        res.status(400).json({ error: 'Model and equipment_type are required' });
        return;
      }

      if (typeof model !== 'string' || typeof equipment_type !== 'string') {
        res.status(400).json({ error: 'Model and equipment_type must be strings' });
        return;
      }

      const equipment = await equipmentService.createEquipment({
        model: model.trim(),
        equipment_type: equipment_type.trim()
      });

      res.status(201).json(equipment);
    } catch (error) {
      console.error('Error creating equipment:', error);
      res.status(500).json({ error: 'Failed to create equipment' });
    }
  }

  // PUT /api/equipment/:id
  async update(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);
      const { model, equipment_type } = req.body;

      if (isNaN(id)) {
        res.status(400).json({ error: 'Invalid equipment ID' });
        return;
      }

      // Check if equipment exists
      const existingEquipment = await equipmentService.getEquipmentById(id);
      if (!existingEquipment) {
        res.status(404).json({ error: 'Equipment not found' });
        return;
      }

      // Validate input
      if (model !== undefined && typeof model !== 'string') {
        res.status(400).json({ error: 'Model must be a string' });
        return;
      }

      if (equipment_type !== undefined && typeof equipment_type !== 'string') {
        res.status(400).json({ error: 'Equipment type must be a string' });
        return;
      }

      const updateData: any = {};
      if (model !== undefined) updateData.model = model.trim();
      if (equipment_type !== undefined) updateData.equipment_type = equipment_type.trim();

      const equipment = await equipmentService.updateEquipment(id, updateData);

      res.json(equipment);
    } catch (error) {
      console.error('Error updating equipment:', error);
      res.status(500).json({ error: 'Failed to update equipment' });
    }
  }

  // PATCH /api/equipment/:id/transfer
  async transfer(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);
      const { room_name, building_type } = req.body;

      if (isNaN(id)) {
        res.status(400).json({ error: 'Invalid equipment ID' });
        return;
      }

      // Validate inputs
      if (!room_name || !building_type) {
        res.status(400).json({ error: 'Room name and building type are required' });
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

      // Check if equipment exists
      const existingEquipment = await equipmentService.getEquipmentById(id);
      if (!existingEquipment) {
        res.status(404).json({ error: 'Equipment not found' });
        return;
      }

      // Get or create location
      const location = await locationService.getOrCreateLocation(
        room_name.trim(),
        building_type
      );

      // Transfer equipment to that location
      const equipment = await equipmentService.transferEquipment(id, location.id);

      res.json(equipment);
    } catch (error) {
      console.error('Error transferring equipment:', error);
      res.status(500).json({ error: 'Failed to transfer equipment' });
    }
  }
  // DELETE /api/equipment/:id
  async delete(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);

      if (isNaN(id)) {
        res.status(400).json({ error: 'Invalid equipment ID' });
        return;
      }

      const deleted = await equipmentService.deleteEquipment(id);

      if (!deleted) {
        res.status(404).json({ error: 'Equipment not found' });
        return;
      }

      res.status(204).send();
    } catch (error) {
      console.error('Error deleting equipment:', error);
      res.status(500).json({ error: 'Failed to delete equipment' });
    }
  }
}

export default new EquipmentController();