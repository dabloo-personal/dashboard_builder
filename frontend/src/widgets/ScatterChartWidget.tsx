import React from 'react';
import {
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';

interface ScatterChartWidgetProps {
  data: Array<{ x: number; y: number }>;
  settings: {
    color?: string;
    showGrid?: boolean;
    xAxisLabel?: string;
    yAxisLabel?: string;
    legendPosition?: 'top' | 'bottom' | 'hidden';
  };
}

export const ScatterChartWidget: React.FC<ScatterChartWidgetProps> = React.memo(({ data, settings }) => {
  const dotColor = settings.color || '#ec4899';
  const showGrid = settings.showGrid !== false;
  const legendPosition = settings.legendPosition || 'bottom';

  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ flex: 1, minHeight: 0 }}>
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.15)" />}
            <XAxis 
              type="number" 
              dataKey="x" 
              name="X Value" 
              stroke="#94a3b8" 
              fontSize={11} 
              tickLine={false}
              dy={10}
              label={settings.xAxisLabel ? { value: settings.xAxisLabel, position: 'insideBottom', offset: -5, fill: '#94a3b8', fontSize: 11 } : undefined}
            />
            <YAxis 
              type="number" 
              dataKey="y" 
              name="Y Value" 
              stroke="#94a3b8" 
              fontSize={11} 
              tickLine={false}
              dx={-5}
              label={settings.yAxisLabel ? { value: settings.yAxisLabel, angle: -90, position: 'insideLeft', fill: '#94a3b8', fontSize: 11 } : undefined}
            />
            <Tooltip
              cursor={{ strokeDasharray: '3 3' }}
              contentStyle={{
                backgroundColor: '#111827',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '8px',
                fontSize: '12px'
              }}
              itemStyle={{ color: '#f8fafc' }}
              labelStyle={{ color: '#94a3b8' }}
            />
            {legendPosition !== 'hidden' && (
              <Legend 
                verticalAlign={legendPosition === 'top' ? 'top' : 'bottom'} 
                height={36} 
                iconType="circle"
                wrapperStyle={{ fontSize: '11px', color: '#94a3b8' }}
              />
            )}
            <Scatter 
              name="Data Point correlation" 
              data={data} 
              fill={dotColor} 
            />
          </ScatterChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
});

ScatterChartWidget.displayName = 'ScatterChartWidget';
export default ScatterChartWidget;
