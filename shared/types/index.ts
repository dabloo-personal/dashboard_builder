export interface WidgetLayout {
  x: number;
  y: number;
  w: number;
  h: number;
}

export type WidgetType = 'line' | 'bar' | 'scatter' | 'treemap' | 'pie';

export interface WidgetSettings {
  color?: string;
  showGrid?: boolean;
  xAxisLabel?: string;
  yAxisLabel?: string;
  legendPosition?: 'top' | 'bottom' | 'hidden';
  [key: string]: any;
}

export interface IWidget {
  id: string; // unique UUID client-side/db-side
  type: WidgetType;
  title: string;
  datasource: string; // API path or query configurations
  layout: WidgetLayout;
  settings: WidgetSettings;
}

export interface IDashboard {
  _id?: string;
  name: string;
  widgets: IWidget[];
  createdAt?: string;
  updatedAt?: string;
}

export interface DashboardCreateDto {
  name: string;
  widgets?: IWidget[];
}

export interface DashboardUpdateDto {
  name?: string;
  widgets?: IWidget[];
}

export interface WidgetDataResponse {
  widgetId: string;
  type: WidgetType;
  data: any;
  timestamp: string;
}
