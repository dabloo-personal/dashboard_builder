import { Router } from 'express';
import { WidgetController } from '../controllers/WidgetController';
import { validate } from '../middleware/validate';
import { WidgetDataQuerySchema } from '../validators/dashboard.validator';

const router = Router();
const controller = new WidgetController();

router.get('/types', controller.getWidgetTypes);
router.get('/:id/data', validate(WidgetDataQuerySchema), controller.getWidgetData);

export default router;
