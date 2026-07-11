import { Request, Response, NextFunction } from 'express';
import { DashboardService } from '../services/DashboardService';

export class DashboardController {
  private service: DashboardService;

  constructor(service: DashboardService = new DashboardService()) {
    this.service = service;
  }

  create = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const dashboard = await this.service.createDashboard(req.body);
      res.status(201).json({
        status: 'success',
        data: dashboard
      });
    } catch (error) {
      next(error);
    }
  };

  getById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const dashboard = await this.service.getDashboardById(id);
      res.status(200).json({
        status: 'success',
        data: dashboard
      });
    } catch (error) {
      next(error);
    }
  };

  update = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const dashboard = await this.service.updateDashboard(id, req.body);
      res.status(200).json({
        status: 'success',
        data: dashboard
      });
    } catch (error) {
      next(error);
    }
  };

  delete = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const success = await this.service.deleteDashboard(id);
      res.status(200).json({
        status: 'success',
        message: 'Dashboard deleted successfully',
        data: { success }
      });
    } catch (error) {
      next(error);
    }
  };

  getAll = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const dashboards = await this.service.getAllDashboards();
      res.status(200).json({
        status: 'success',
        data: dashboards
      });
    } catch (error) {
      next(error);
    }
  };
}
