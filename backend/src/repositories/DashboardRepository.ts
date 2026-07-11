import { DashboardModel, IDashboardDocument } from '../models/Dashboard';
import { DashboardCreateDto, DashboardUpdateDto } from '@shared/types';

export class DashboardRepository {
  async create(data: DashboardCreateDto): Promise<IDashboardDocument> {
    const dashboard = new DashboardModel(data);
    return await dashboard.save();
  }

  async findById(id: string): Promise<IDashboardDocument | null> {
    return await DashboardModel.findById(id).exec();
  }

  async update(id: string, data: DashboardUpdateDto): Promise<IDashboardDocument | null> {
    return await DashboardModel.findByIdAndUpdate(
      id,
      { $set: data },
      { new: true, runValidators: true }
    ).exec();
  }

  async delete(id: string): Promise<boolean> {
    const result = await DashboardModel.findByIdAndDelete(id).exec();
    return result !== null;
  }

  async findAll(): Promise<IDashboardDocument[]> {
    return await DashboardModel.find().sort({ updatedAt: -1 }).exec();
  }
}
