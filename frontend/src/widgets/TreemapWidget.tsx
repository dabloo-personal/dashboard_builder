import React from 'react';
import { ResponsiveContainer, Treemap } from 'recharts';

interface TreemapWidgetProps {
  data: any;
  settings: {
    color?: string;
  };
}

// Custom Treemap Content component to match the dark theme and add glassmorphism style
const CustomTreemapContent = (props: any) => {
  const { x, y, width, height, index, name, value, depth } = props;

  // Curated, beautiful gradients/colors based on index
  const colors = [
    '#6366f1', // indigo
    '#3b82f6', // blue
    '#0ea5e9', // sky
    '#10b981', // emerald
    '#f59e0b', // amber
    '#ec4899'  // pink
  ];
  const color = colors[index % colors.length];

  if (width < 25 || height < 20) return null;

  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        style={{
          fill: depth === 1 ? 'none' : color,
          stroke: '#0b0f19',
          strokeWidth: 2,
          opacity: 0.85
        }}
      />
      {width > 40 && height > 30 && (
        <text
          x={x + 8}
          y={y + 18}
          fill="#f8fafc"
          fontSize={11}
          fontWeight={500}
        >
          {name}
        </text>
      )}
      {width > 40 && height > 45 && value !== undefined && (
        <text
          x={x + 8}
          y={y + 32}
          fill="rgba(248, 250, 252, 0.7)"
          fontSize={10}
        >
          {value}
        </text>
      )}
    </g>
  );
};

export const TreemapWidget: React.FC<TreemapWidgetProps> = React.memo(({ data }) => {
  // Convert root data object { name, children } into a children list for recharts
  const treemapData = data && data.children ? data.children : [];

  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ flex: 1, minHeight: 0 }}>
        {treemapData.length === 0 ? (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#94a3b8' }}>
            No data available
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <Treemap
              data={treemapData}
              dataKey="value"
              nameKey="name"
              stroke="#0b0f19"
              content={<CustomTreemapContent />}
            />
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
});

TreemapWidget.displayName = 'TreemapWidget';
export default TreemapWidget;
