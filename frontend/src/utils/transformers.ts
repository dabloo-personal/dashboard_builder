/**
 * Data transformation utilities for mapping generic API responses into chart-ready structures.
 */

export interface LinePoint {
  date: string;
  value: number;
}

export interface BarPoint {
  label: string;
  value: number;
}

export interface ScatterPoint {
  x: number;
  y: number;
}

export interface TreemapNode {
  name: string;
  value?: number;
  children?: TreemapNode[];
}

export interface PiePoint {
  label: string;
  value: number;
}

export interface PieDataPoint {
  x: number;
  y: number;
}

export function transformLineData(rawData: any): LinePoint[] {
  if (!rawData || !Array.isArray(rawData)) {
    console.warn('[Transformer]: Expected array for Line data, received:', rawData);
    return [];
  }
  return rawData.map(item => ({
    date: String(item.date || ''),
    value: typeof item.value === 'number' ? item.value : parseFloat(item.value) || 0
  }));
}

export function transformBarData(rawData: any): BarPoint[] {
  if (!rawData || !Array.isArray(rawData)) {
    console.warn('[Transformer]: Expected array for Bar data, received:', rawData);
    return [];
  }
  return rawData.map(item => ({
    label: String(item.label || ''),
    value: typeof item.value === 'number' ? item.value : parseFloat(item.value) || 0
  }));
}

export function transformScatterData(rawData: any): ScatterPoint[] {
  if (!rawData || !Array.isArray(rawData)) {
    console.warn('[Transformer]: Expected array for Scatter data, received:', rawData);
    return [];
  }
  return rawData.map(item => ({
    x: typeof item.x === 'number' ? item.x : parseFloat(item.x) || 0,
    y: typeof item.y === 'number' ? item.y : parseFloat(item.y) || 0
  }));
}

export function transformTreemapData(rawData: any): TreemapNode {
  if (!rawData || typeof rawData !== 'object') {
    console.warn('[Transformer]: Expected object for Treemap, received:', rawData);
    return { name: 'Root', children: [] };
  }

  // Ensure children array exists
  const cleanChildren = (nodes?: any[]): TreemapNode[] => {
    if (!nodes || !Array.isArray(nodes)) return [];
    return nodes.map(n => ({
      name: String(n.name || ''),
      value: typeof n.value === 'number' ? n.value : undefined,
      children: n.children ? cleanChildren(n.children) : undefined
    }));

  };
  

  return {
    name: String(rawData.name || 'Global'),
    children: rawData.children ? cleanChildren(rawData.children) : []
  };
}

export function transformPieData(rawData: any): PiePoint[] {
  if (!rawData || !Array.isArray(rawData)) {
    console.warn('[Transformer]: Expected array for Pie data, received:', rawData);
    return [];
  }
  return rawData.map(item => ({
    label: String(item.label || item.name || ''),
    value: typeof item.value === 'number' ? item.value : parseFloat(item.value) || 0
  }));
}
