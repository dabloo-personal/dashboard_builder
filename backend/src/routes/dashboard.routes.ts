import { Router } from 'express';
import { DashboardController } from '../controllers/DashboardController';
import { validate } from '../middleware/validate';
import { CreateDashboardSchema, UpdateDashboardSchema } from '../validators/dashboard.validator';

const router = Router();
const controller = new DashboardController();

router.post('/', validate(CreateDashboardSchema), controller.create);
router.get('/', controller.getAll);
router.get('/:id', controller.getById);
router.put('/:id', validate(UpdateDashboardSchema), controller.update);
router.delete('/:id', controller.delete);

export default router;
