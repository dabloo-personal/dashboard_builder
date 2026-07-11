import { DashboardRepository } from '../repositories/DashboardRepository';
import { DashboardCreateDto, DashboardUpdateDto } from '@shared/types';
import { IDashboardDocument } from '../models/Dashboard';

export class DashboardService {
  private repository: DashboardRepository;

  constructor(repository: DashboardRepository = new DashboardRepository()) {
    this.repository = repository;
  }

  async createDashboard(data: DashboardCreateDto): Promise<IDashboardDocument> {
    if (!data.name) {
      throw new Error('Dashboard name is required.');
    }
    return await this.repository.create({
      name: data.name,
      widgets: data.widgets || []
    });
  }

  async getDashboardById(id: string): Promise<IDashboardDocument> {
    const dashboard = await this.repository.findById(id);
    if (!dashboard) {
      throw new Error(`Dashboard with ID ${id} not found.`);
    }
    return dashboard;
  }

  async updateDashboard(id: string, data: DashboardUpdateDto): Promise<IDashboardDocument> {
    // Ensure dashboard exists
    await this.getDashboardById(id);
    const updated = await this.repository.update(id, data);
    if (!updated) {
      throw new Error(`Failed to update dashboard with ID ${id}.`);
    }
    return updated;
  }

  async deleteDashboard(id: string): Promise<boolean> {
    await this.getDashboardById(id);
    return await this.repository.delete(id);
  }

  async getAllDashboards(): Promise<IDashboardDocument[]> {
    return await this.repository.findAll();
  }
}
