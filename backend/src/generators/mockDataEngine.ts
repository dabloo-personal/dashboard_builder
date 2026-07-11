export interface TimeSeriesDataPoint {
  date: string;
  value: number;
}

export interface CategoryDataPoint {
  label: string;
  value: number;
}

export interface ScatterDataPoint {
  x: number;
  y: number;
}

export interface TreemapNode {
  name: string;
  value?: number;
  children?: TreemapNode[];
}

export interface PieDataPoint {
  x: number;
  y: number;
}

export class MockDataEngine {
  /**
   * Generates continuous time-series data points with trends or cycles.
   * Format: { date: ISOString, value: number }
   */
  static generateTimeSeries(points = 20, seed = 1): TimeSeriesDataPoint[] {
    const data: TimeSeriesDataPoint[] = [];
    const now = new Date();
    // Deterministic random generator based on a seed
    let currentRandom = seed;
    const lcgRandom = () => {
      currentRandom = (currentRandom * 1664525 + 1013904223) % 4294967296;
      return currentRandom / 4294967296;
    };

    // Vary time intervals based on seed: 0 = Daily, 1 = Hourly, 2 = 12-Hourly
    const intervalType = seed % 3;
    const intervals = [
      24 * 60 * 60 * 1000, // 1 day
      60 * 60 * 1000,      // 1 hour
      12 * 60 * 60 * 1000  // 12 hours
    ];
    const interval = intervals[intervalType];
    let baseValue = 100 + lcgRandom() * 50;

    for (let i = points - 1; i >= 0; i--) {
      const date = new Date(now.getTime() - i * interval);
      let dateLabel = date.toISOString().split('T')[0];
      
      // If hourly interval, show HH:MM format
      if (intervalType === 1) {
        dateLabel = date.toTimeString().split(' ')[0].substring(0, 5);
      } else if (intervalType === 2) {
        // Show short date + hour
        const day = date.getDate();
        const hr = String(date.getHours()).padStart(2, '0');
        dateLabel = `${date.toLocaleString('en-US', { month: 'short' })} ${day} ${hr}:00`;
      }

      const fluctuation = (lcgRandom() - 0.48) * 15;
      baseValue = Math.max(10, baseValue + fluctuation);
      data.push({
        date: dateLabel,
        value: parseFloat(baseValue.toFixed(2))
      });
    }
    return data;
  }

  /**
   * Generates categorical data for bar/pie charts.
   * Format: { label: string, value: number }
   */
  static generateCategoryData(seed = 1): CategoryDataPoint[] {
    let currentRandom = seed;
    const lcgRandom = () => {
      currentRandom = (currentRandom * 1664525 + 1013904223) % 4294967296;
      return currentRandom / 4294967296;
    };

    // Vary category labels based on seed
    const categorySets = [
      ['North America', 'Europe', 'Asia Pacific', 'Latin America', 'Middle East & Africa'],
      ['SaaS Licenses', 'Enterprise Support', 'Professional Services', 'Training Modules'],
      ['Chrome Browser', 'Safari Webkit', 'Firefox Quantum', 'Edge Chromium', 'Opera Neon'],
      ['Direct Hits', 'Search Organic', 'Social Referral', 'Paid Search Ads', 'Email Campaign']
    ];
    
    const categories = categorySets[seed % categorySets.length];
    return categories.map(cat => ({
      label: cat,
      value: Math.round(50 + lcgRandom() * 950)
    }));
  }

  /**
   * Generates scatter plot data reflecting x/y coordinates.
   * Format: { x: number, y: number }
   */
  static generateScatterData(points = 30, seed = 1): ScatterDataPoint[] {
    const data: ScatterDataPoint[] = [];
    let currentRandom = seed;
    const lcgRandom = () => {
      currentRandom = (currentRandom * 1664525 + 1013904223) % 4294967296;
      return currentRandom / 4294967296;
    };

    for (let i = 0; i < points; i++) {
      // Create correlation: y is somewhat proportional to x with some noise
      const x = Math.round(10 + lcgRandom() * 90);
      const noise = (lcgRandom() - 0.5) * 20;
      const y = Math.round(x * 1.2 + 15 + noise);
      data.push({ x, y });
    }
    return data;
  }

  /**
   * Generates recursive treemap/hierarchical structure.
   * Format: { name: string, children: [ { name: string, value: number }, ... ] }
   */
  static generateHierarchyData(seed = 1): TreemapNode {
    let currentRandom = seed;
    const lcgRandom = () => {
      currentRandom = (currentRandom * 1664525 + 1013904223) % 4294967296;
      return currentRandom / 4294967296;
    };

    const departments = [
      {
        name: 'Engineering',
        teams: ['Frontend', 'Backend', 'DevOps', 'QA']
      },
      {
        name: 'Sales',
        teams: ['Enterprise', 'Mid-Market', 'SMB']
      },
      {
        name: 'Marketing',
        teams: ['SEO', 'Content', 'Events']
      }
    ];
    
    const root: TreemapNode = {
      name: 'Global',
      children: departments.map(dept => ({
        name: dept.name,
        children: dept.teams.map(team => ({
          name: team,
          value: Math.round(10 + lcgRandom() * 90)
        }))
      }))
    };

    return root;
  }

  static genratePieData(points = 30, seed = 1): PieDataPoint[] {
    const data: PieDataPoint[] = [];
    let currentRandom = seed;
    const lcgRandom = () => {
      currentRandom = (currentRandom * 1664525 + 1013904223) % 4294967296;
      return currentRandom / 4294967296;
    };

    for (let i = 0; i < points; i++) {
      // Create correlation: y is somewhat proportional to x with some noise
      const x = Math.round(10 + lcgRandom() * 90);
      const noise = (lcgRandom() - 0.5) * 20;
      const y = Math.round(x * 1.2 + 15 + noise);
      data.push({ x, y });
    }
    return data;
  }
}
