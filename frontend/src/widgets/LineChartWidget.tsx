import React from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';

interface LineChartWidgetProps {
  data: Array<{ date: string; value: number }>;
  settings: {
    color?: string;
    showGrid?: boolean;
    xAxisLabel?: string;
    yAxisLabel?: string;
    legendPosition?: 'top' | 'bottom' | 'hidden';
  };
}

export const LineChartWidget: React.FC<LineChartWidgetProps> = React.memo(({ data, settings }) => {
  const lineColor = settings.color || '#6366f1';
  const showGrid = settings.showGrid !== false;
  const legendPosition = settings.legendPosition || 'bottom';

  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ flex: 1, minHeight: 0 }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.15)" />}
            <XAxis 
              dataKey="date" 
              stroke="#94a3b8" 
              fontSize={11} 
              tickLine={false} 
              dy={10}
              label={settings.xAxisLabel ? { value: settings.xAxisLabel, position: 'insideBottom', offset: -5, fill: '#94a3b8', fontSize: 11 } : undefined}
            />
            <YAxis 
              stroke="#94a3b8" 
              fontSize={11} 
              tickLine={false}
              dx={-5}
              label={settings.yAxisLabel ? { value: settings.yAxisLabel, angle: -90, position: 'insideLeft', fill: '#94a3b8', fontSize: 11 } : undefined}
            />
            <Tooltip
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
            <Line
              type="monotone"
              dataKey="value"
              name="Value"
              stroke={lineColor}
              strokeWidth={2.5}
              dot={{ r: 3, strokeWidth: 1 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
});

LineChartWidget.displayName = 'LineChartWidget';
export default LineChartWidget;
