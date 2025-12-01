import { Router } from 'express';
import locationController from '../controllers/location.controller';

const router = Router();

router.get('/', locationController.getAll.bind(locationController));
router.get('/:id', locationController.getById.bind(locationController));
router.post('/', locationController.create.bind(locationController));  

export default router;