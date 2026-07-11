import { widgetBackendRegistry, WidgetTypeInfo } from '../registry/widgetBackendRegistry';
import { WidgetType } from '@shared/types';

export class WidgetDataService {
  getWidgetTypes(): WidgetTypeInfo[] {
    return widgetBackendRegistry.getWidgetTypes();
  }

  getWidgetData(type: string, seed?: number, points?: number): any {
    if (!widgetBackendRegistry.hasType(type)) {
      throw new Error(`Unsupported widget type: ${type}`);
    }

    const generator = widgetBackendRegistry.getGenerator(type);
    if (!generator) {
      throw new Error(`Generator not configured for widget type: ${type}`);
    }

    return generator(seed, points);
  }
}
