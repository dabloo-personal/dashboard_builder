import { describe, test, expect } from 'vitest';
import { widgetRegistry } from '../registry/widgetRegistry';

describe('Frontend WidgetRegistry Unit/Integration Tests', () => {
  test('should return registered widget entry correctly', () => {
    const lineEntry = widgetRegistry.get('line');
    
    expect(lineEntry).toBeDefined();
    expect(lineEntry?.type).toBe('line');
    expect(lineEntry?.name).toBe('Time Series Line Chart');
    expect(typeof lineEntry?.transformData).toBe('function');
    expect(lineEntry?.component).toBeDefined();
  });

  test('should contain all 5 standard visualization widgets', () => {
    const all = widgetRegistry.getAll();
    expect(all.length).toBe(5);
    
    const types = all.map(entry => entry.type);
    expect(types).toContain('line');
    expect(types).toContain('bar');
    expect(types).toContain('scatter');
    expect(types).toContain('treemap');
    expect(types).toContain('pie');
  });

  test('should return undefined for unregistered widget type', () => {
    const radarEntry = widgetRegistry.get('radar');
    expect(radarEntry).toBeUndefined();
  });
});
