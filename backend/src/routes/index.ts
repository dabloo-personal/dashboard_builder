import { Router } from 'express';
import dashboardRouter from './dashboard.routes';
import widgetRouter from './widget.routes';

const router = Router();

router.use('/dashboards', dashboardRouter);
router.use('/widgets', widgetRouter);

export default router;
