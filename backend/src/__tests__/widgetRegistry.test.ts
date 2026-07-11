import { widgetBackendRegistry } from '../registry/widgetBackendRegistry';

describe('WidgetBackendRegistry integration tests', () => {
  test('hasType should correctly identify valid widget types', () => {
    expect(widgetBackendRegistry.hasType('line')).toBe(true);
    expect(widgetBackendRegistry.hasType('bar')).toBe(true);
    expect(widgetBackendRegistry.hasType('scatter')).toBe(true);
    expect(widgetBackendRegistry.hasType('treemap')).toBe(true);
    expect(widgetBackendRegistry.hasType('pie')).toBe(true);
    expect(widgetBackendRegistry.hasType('radar')).toBe(false);
  });

  test('getGenerator should retrieve correct generator mapping', () => {
    const lineGen = widgetBackendRegistry.getGenerator('line');
    expect(typeof lineGen).toBe('function');

    const result = lineGen?.(1, 5);
    expect(result.length).toBe(5);
  });

  test('getWidgetTypes should return configuration schema metadata', () => {
    const list = widgetBackendRegistry.getWidgetTypes();
    expect(list.length).toBe(5);
    expect(list.find(w => w.type === 'treemap')).toEqual({
      type: 'treemap',
      name: 'Hierarchical Treemap',
      description: 'Displays nested rectangular ratios of structural breakdown.',
      defaultLayout: { w: 6, h: 4 }
    });
  });
});
