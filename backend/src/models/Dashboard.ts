import { Schema, model, Document } from 'mongoose';
import { IDashboard, IWidget } from '@shared/types';

export interface IDashboardDocument extends Omit<IDashboard, '_id'>, Document {
  createdAt: string;
  updatedAt: string;
}

const WidgetSchema = new Schema<IWidget>({
  id: { type: String, required: true },
  type: { 
    type: String, 
    required: true, 
    enum: ['line', 'bar', 'scatter', 'treemap', 'pie'] 
  },
  title: { type: String, required: true },
  datasource: { type: String, required: true },
  layout: {
    x: { type: Number, required: true },
    y: { type: Number, required: true },
    w: { type: Number, required: true },
    h: { type: Number, required: true }
  },
  settings: { type: Schema.Types.Mixed, default: {} }
}, { _id: false });

const DashboardSchema = new Schema<IDashboardDocument>({
  name: { type: String, required: true, trim: true },
  widgets: { type: [WidgetSchema], default: [] }
}, {
  timestamps: true
});

export const DashboardModel = model<IDashboardDocument>('Dashboard', DashboardSchema);
export default DashboardModel;
