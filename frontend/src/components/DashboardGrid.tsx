import React, { useMemo, useCallback } from 'react';
import { Responsive, WidthProvider } from 'react-grid-layout';
import { IWidget } from '@shared/types';
import { useDashboardStore } from '../store/dashboardStore';
import WidgetWrapper from './WidgetWrapper';

// Grid Layout CSS
import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';

const ResponsiveGridLayout = WidthProvider(Responsive);

interface DashboardGridProps {
  onEditWidget: (widget: IWidget) => void;
}

export const DashboardGrid: React.FC<DashboardGridProps> = ({ onEditWidget }) => {
  const widgets = useDashboardStore((state) => state.widgets);
  const isEditMode = useDashboardStore((state) => state.isEditMode);
  const updateLayouts = useDashboardStore((state) => state.updateLayouts);

  // Memoize grid item layout mapping to prevent redundant re-computations
  const layout = useMemo(() => {
    return widgets.map((w) => ({
      i: w.id,
      x: w.layout.x,
      y: w.layout.y,
      w: w.layout.w,
      h: w.layout.h,
      isDraggable: isEditMode,
      isResizable: isEditMode
    }));
  }, [widgets, isEditMode]);

  // Handle drag/resize updates
  const handleLayoutChange = useCallback((newLayout: Array<{ i: string; x: number; y: number; w: number; h: number }>) => {
    updateLayouts(newLayout);
  }, [updateLayouts]);

  if (widgets.length === 0) {
    return (
      <div className="glass-panel" style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
        minHeight: '400px',
        color: 'var(--text-secondary)',
        gap: '16px',
        padding: '40px',
        textAlign: 'center'
      }}>
        <div style={{ fontSize: '2.5rem' }}>🗃️</div>
        <div>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '6px' }}>Empty Dashboard Canvas</h3>
          <p style={{ fontSize: '0.85rem', maxWidth: '350px', margin: '0 auto' }}>
            Click "Customize Layout" followed by "Add Widget" to construct your clean architecture visualization layout.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ flex: 1, margin: '0 -10px' }}>
      <ResponsiveGridLayout
        className="layout"
        layouts={{ lg: layout, md: layout, sm: layout, xs: layout }}
        breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0 }}
        cols={{ lg: 12, md: 10, sm: 6, xs: 4, xxs: 2 }}
        rowHeight={95}
        margin={[16, 16]}
        draggableHandle=".widget-drag-handle"
        onDragStop={handleLayoutChange}
        onResizeStop={handleLayoutChange}
        isDraggable={isEditMode}
        isResizable={isEditMode}
      >
        {widgets.map((widget) => (
          <div key={widget.id}>
            <WidgetWrapper widget={widget} onEdit={onEditWidget} />
          </div>
        ))}
      </ResponsiveGridLayout>
    </div>
  );
};

export default DashboardGrid;
