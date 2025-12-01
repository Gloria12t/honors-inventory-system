import { Router } from 'express';
import equipmentController from '../controllers/equipment.controller';

const router = Router();

router.get('/', equipmentController.getAll.bind(equipmentController));
router.get('/:id', equipmentController.getById.bind(equipmentController));
router.post('/', equipmentController.create.bind(equipmentController));
router.put('/:id', equipmentController.update.bind(equipmentController));
router.patch('/:id/transfer', equipmentController.transfer.bind(equipmentController));
router.delete('/:id', equipmentController.delete.bind(equipmentController));

export default router;