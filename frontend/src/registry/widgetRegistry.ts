import React from 'react';
import LineChartWidget from '../widgets/LineChartWidget';
import BarChartWidget from '../widgets/BarChartWidget';
import ScatterChartWidget from '../widgets/ScatterChartWidget';
import TreemapWidget from '../widgets/TreemapWidget';
import {
  transformLineData,
  transformBarData,
  transformScatterData,
  transformTreemapData,
  transformPieData
} from '../utils/transformers';
import PieChartWidget from '../widgets/PieChartWidget';

export interface WidgetRegistryEntry {
  type: string;
  name: string;
  component: React.ComponentType<any>;
  transformData: (rawData: any) => any;
  defaultSettings: Record<string, any>;
}

class WidgetRegistry {
  private registry = new Map<string, WidgetRegistryEntry>();

  constructor() {
    this.register({
      type: 'line',
      name: 'Time Series Line Chart',
      component: LineChartWidget,
      transformData: transformLineData,
      defaultSettings: {
        color: '#6366f1',
        showGrid: true,
        xAxisLabel: 'Timeline',
        yAxisLabel: 'Metrics',
        legendPosition: 'bottom'
      }
    });

    this.register({
      type: 'bar',
      name: 'Categorical Bar Chart',
      component: BarChartWidget,
      transformData: transformBarData,
      defaultSettings: {
        color: '#0ea5e9',
        showGrid: true,
        xAxisLabel: 'Categories',
        yAxisLabel: 'Totals',
        legendPosition: 'bottom'
      }
    });

    this.register({
      type: 'scatter',
      name: 'Relationship Scatter Plot',
      component: ScatterChartWidget,
      transformData: transformScatterData,
      defaultSettings: {
        color: '#ec4899',
        showGrid: true,
        xAxisLabel: 'X-Axis',
        yAxisLabel: 'Y-Axis',
        legendPosition: 'bottom'
      }
    });

    this.register({
      type: 'treemap',
      name: 'Hierarchical Treemap',
      component: TreemapWidget,
      transformData: transformTreemapData,
      defaultSettings: {}
    });

    this.register({
      type: 'pie',
      name: 'Pie Chart',
    component: PieChartWidget,
    transformData: transformPieData,
    defaultSettings: {
      color: '#6366f1',
      showGrid: true,
    }
    });
  }

  register(entry: WidgetRegistryEntry) {
    this.registry.set(entry.type, entry);
  }

  get(type: string): WidgetRegistryEntry | undefined {
    return this.registry.get(type);
  }

  getAll(): WidgetRegistryEntry[] {
    return Array.from(this.registry.values());
  }
}

export const widgetRegistry = new WidgetRegistry();
