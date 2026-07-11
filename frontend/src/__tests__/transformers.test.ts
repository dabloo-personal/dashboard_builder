import { describe, test, expect } from 'vitest';
import {
  transformLineData,
  transformBarData,
  transformScatterData,
  transformTreemapData
} from '../utils/transformers';

describe('Frontend Data Transformers Unit Test Suite', () => {
  test('transformLineData parses normal and corrupted data points safely', () => {
    const raw = [
      { date: '2026-07-01', value: 45.2 },
      { date: '2026-07-02', value: '48.9' }, // string number
      { date: '2026-07-03' } // missing value
    ];
    const res = transformLineData(raw);

    expect(res).toEqual([
      { date: '2026-07-01', value: 45.2 },
      { date: '2026-07-02', value: 48.9 },
      { date: '2026-07-03', value: 0 }
    ]);

    expect(transformLineData(null)).toEqual([]);
    expect(transformLineData({})).toEqual([]);
  });

  test('transformBarData parses categorical values safely', () => {
    const raw = [
      { label: 'Europe', value: 120 },
      { label: 'Asia' }
    ];
    const res = transformBarData(raw);

    expect(res).toEqual([
      { label: 'Europe', value: 120 },
      { label: 'Asia', value: 0 }
    ]);
  });

  test('transformScatterData aligns coordinate points correctly', () => {
    const raw = [
      { x: 10, y: 15 },
      { x: '20', y: 30 }
    ];
    const res = transformScatterData(raw);

    expect(res).toEqual([
      { x: 10, y: 15 },
      { x: 20, y: 30 }
    ]);
  });

  test('transformTreemapData normalizes hierarchical structures safely', () => {
    const raw = {
      name: 'Global HQ',
      children: [
        { name: 'Dev', value: 40 },
        { name: 'Design', value: 'invalid' } // bad value
      ]
    };
    const res = transformTreemapData(raw);

    expect(res.name).toBe('Global HQ');
    expect(res.children?.length).toBe(2);
    expect(res.children?.[0]).toEqual({ name: 'Dev', value: 40 });
    expect(res.children?.[1]).toEqual({ name: 'Design', value: undefined }); // normalized to undefined or filtered

    expect(transformTreemapData(null)).toEqual({ name: 'Root', children: [] });
  });
});
