import { Request, Response, NextFunction } from 'express';
import { WidgetDataService } from '../services/WidgetDataService';

export class WidgetController {
  private service: WidgetDataService;

  constructor(service: WidgetDataService = new WidgetDataService()) {
    this.service = service;
  }

  getWidgetTypes = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const types = this.service.getWidgetTypes();
      res.status(200).json({
        status: 'success',
        data: types
      });
    } catch (error) {
      next(error);
    }
  };

  getWidgetData = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const type = req.query.type as string;
      const seed = req.query.seed ? parseInt(req.query.seed as string, 10) : undefined;
      const points = req.query.points ? parseInt(req.query.points as string, 10) : undefined;

      const data = this.service.getWidgetData(type, seed, points);

      res.status(200).json({
        status: 'success',
        widgetId: id,
        type,
        data,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      next(error);
    }
  };
}
