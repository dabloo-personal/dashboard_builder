import { WidgetType } from '@shared/types';
import { MockDataEngine } from '../generators/mockDataEngine';

export interface WidgetTypeInfo {
  type: WidgetType;
  name: string;
  description: string;
  defaultLayout: { w: number; h: number };
}

export type GeneratorFunction = (seed?: number, points?: number) => any;

class WidgetBackendRegistry {
  private generators = new Map<WidgetType, GeneratorFunction>();
  private metadata = new Map<WidgetType, WidgetTypeInfo>();

  constructor() {
    // Register types and their mock data generators
    this.register('line', {
      type: 'line',
      name: 'Time Series Line Chart',
      description: 'Visualizes trend lines over temporal boundaries.',
      defaultLayout: { w: 6, h: 4 }
    }, (seed, points) => MockDataEngine.generateTimeSeries(points, seed));

    this.register('bar', {
      type: 'bar',
      name: 'Categorical Bar Chart',
      description: 'Compares performance across discrete categories.',
      defaultLayout: { w: 6, h: 4 }
    }, (seed) => MockDataEngine.generateCategoryData(seed));

    this.register('scatter', {
      type: 'scatter',
      name: 'Scatter Plot Matrix',
      description: 'Correlates relationship patterns between two variables.',
      defaultLayout: { w: 6, h: 4 }
    }, (seed, points) => MockDataEngine.generateScatterData(points, seed));

    this.register('treemap', {
      type: 'treemap',
      name: 'Hierarchical Treemap',
      description: 'Displays nested rectangular ratios of structural breakdown.',
      defaultLayout: { w: 6, h: 4 }
    }, (seed) => MockDataEngine.generateHierarchyData(seed));

    this.register('pie', {
      type: 'pie',
      name: 'Proportional Pie Chart',
      description: 'Compares parts of a whole.',
      defaultLayout: { w: 6, h: 4 }
    }, (seed) => MockDataEngine.generateCategoryData(seed));
  }

  register(type: WidgetType, info: WidgetTypeInfo, generator: GeneratorFunction) {
    this.metadata.set(type, info);
    this.generators.set(type, generator);
  }

  getGenerator(type: WidgetType): GeneratorFunction | undefined {
    return this.generators.get(type);
  }

  getWidgetTypes(): WidgetTypeInfo[] {
    return Array.from(this.metadata.values());
  }

  hasType(type: string): type is WidgetType {
    return ['line', 'bar', 'scatter', 'treemap', 'pie'].includes(type as WidgetType);
  }
}

export const widgetBackendRegistry = new WidgetBackendRegistry();
