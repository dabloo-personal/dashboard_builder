import { MockDataEngine } from '../generators/mockDataEngine';

describe('MockDataEngine Generator Suite', () => {
  test('generateTimeSeries should generate formatted points', () => {
    const points = 15;
    const data = MockDataEngine.generateTimeSeries(points, 42);

    expect(Array.isArray(data)).toBe(true);
    expect(data.length).toBe(points);
    expect(data[0]).toHaveProperty('date');
    expect(data[0]).toHaveProperty('value');
    expect(typeof data[0].date).toBe('string');
    expect(typeof data[0].value).toBe('number');
  });

  test('generateCategoryData should generate formatted points', () => {
    const data = MockDataEngine.generateCategoryData(10);

    expect(Array.isArray(data)).toBe(true);
    expect(data.length).toBeGreaterThan(0);
    expect(data[0]).toHaveProperty('label');
    expect(data[0]).toHaveProperty('value');
    expect(typeof data[0].label).toBe('string');
    expect(typeof data[0].value).toBe('number');
  });

  test('generateScatterData should generate formatted coordinate sets', () => {
    const points = 25;
    const data = MockDataEngine.generateScatterData(points, 5);

    expect(Array.isArray(data)).toBe(true);
    expect(data.length).toBe(points);
    expect(data[0]).toHaveProperty('x');
    expect(data[0]).toHaveProperty('y');
    expect(typeof data[0].x).toBe('number');
    expect(typeof data[0].y).toBe('number');
  });

  test('generateHierarchyData should generate structured hierarchical treemaps', () => {
    const data = MockDataEngine.generateHierarchyData(3);

    expect(data).toHaveProperty('name');
    expect(data.name).toBe('Global');
    expect(Array.isArray(data.children)).toBe(true);
    expect(data.children?.length).toBeGreaterThan(0);

    const firstDept = data.children?.[0];
    expect(firstDept).toHaveProperty('name');
    expect(Array.isArray(firstDept?.children)).toBe(true);

    const firstTeam = firstDept?.children?.[0];
    expect(firstTeam).toHaveProperty('name');
    expect(firstTeam).toHaveProperty('value');
    expect(typeof firstTeam?.value).toBe('number');
  });
});
