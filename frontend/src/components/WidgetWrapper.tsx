import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Settings, Trash2, AlertCircle, RefreshCw, Loader2 } from 'lucide-react';
import { IWidget } from '@shared/types';
import { api } from '../services/api';
import { widgetRegistry } from '../registry/widgetRegistry';
import { useDashboardStore } from '../store/dashboardStore';
import ErrorBoundary from './ErrorBoundary';

interface WidgetWrapperProps {
  widget: IWidget;
  onEdit: (widget: IWidget) => void;
}

const getDeterministicSeed = (id: string): number => {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = (hash << 5) - hash + id.charCodeAt(i);
    hash |= 0; // Convert to 32bit integer
  }
  return Math.abs(hash) || 1;
};

export const WidgetWrapper: React.FC<WidgetWrapperProps> = ({ widget, onEdit }) => {
  const isEditMode = useDashboardStore((state) => state.isEditMode);
  const removeWidget = useDashboardStore((state) => state.removeWidget);

  // Retrieve registry configuration for this widget type
  const registryEntry = widgetRegistry.get(widget.type);

  // Fetch widget data using React Query
  const { data: rawResponse, isLoading, error, refetch, isFetching } = useQuery({
    queryKey: ['widgetData', widget.id, widget.type, widget.datasource],
    queryFn: async () => {
      // Clean query path: /widgets/:id/data
      const res = await api.get(widget.datasource, {
        params: {
          type: widget.type,
          seed: getDeterministicSeed(widget.id) // unique seed per widget
        }
      });
      return res.data;
    },
    enabled: !widget.settings.useCustomData,
    retry: 1,
    refetchOnWindowFocus: false
  });

  const handleEditClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onEdit(widget);
  };

  const handleDeleteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm(`Are you sure you want to delete "${widget.title}"?`)) {
      removeWidget(widget.id);
    }
  };

  // Process data or render errors
  const renderContent = () => {
    if (widget.settings.useCustomData && widget.settings.customData) {
      if (!registryEntry) {
        return (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--danger)', fontSize: '0.85rem' }}>
            Widget component not found in Registry.
          </div>
        );
      }
      try {
        const transformedData = registryEntry.transformData(widget.settings.customData);
        const ChartComponent = registryEntry.component;
        return (
          <ErrorBoundary>
            <ChartComponent data={transformedData} settings={widget.settings} />
          </ErrorBoundary>
        );
      } catch (transformErr: any) {
        return (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: '8px', color: 'var(--danger)', padding: '16px', textAlign: 'center' }}>
            <AlertCircle size={28} />
            <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Transformation Error</span>
            <span style={{ fontSize: '0.75rem', color: '#fca5a5' }}>{transformErr?.message || 'Data structure mismatch'}</span>
          </div>
        );
      }
    }

    if (isLoading) {
      return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: '12px', color: 'var(--text-secondary)' }}>
          <Loader2 size={28} className="animate-spin" style={{ animation: 'spin 1s linear infinite' }} />
          <span style={{ fontSize: '0.85rem' }}>Fetching source streams...</span>
        </div>
      );
    }

    if (error || !rawResponse || rawResponse.status === 'error') {
      return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: '12px', padding: '16px', color: '#fca5a5', textAlign: 'center' }}>
          <AlertCircle size={32} color="var(--danger)" />
          <div>
            <h5 style={{ fontSize: '0.9rem', fontWeight: 600, margin: '0 0 4px 0' }}>Data Fetch Failed</h5>
            <p style={{ fontSize: '0.75rem', color: '#fca5a5', margin: 0 }}>
              {error instanceof Error ? error.message : 'Invalid API response format'}
            </p>
          </div>
          <button
            onClick={() => refetch()}
            className="btn btn-secondary"
            style={{ padding: '6px 12px', fontSize: '0.75rem' }}
          >
            <RefreshCw size={12} /> Retry Connection
          </button>
        </div>
      );
    }

    if (!registryEntry) {
      return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--danger)', fontSize: '0.85rem' }}>
          Widget component not found in Registry.
        </div>
      );
    }

    try {
      // Transform raw server payload into chart structure
      const transformedData = registryEntry.transformData(rawResponse.data);
      const ChartComponent = registryEntry.component;

      return (
        <ErrorBoundary>
          <ChartComponent data={transformedData} settings={widget.settings} />
        </ErrorBoundary>
      );
    } catch (transformErr: any) {
      return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: '8px', color: 'var(--danger)', padding: '16px', textAlign: 'center' }}>
          <AlertCircle size={28} />
          <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Transformation Error</span>
          <span style={{ fontSize: '0.75rem', color: '#fca5a5' }}>{transformErr?.message || 'Data structure mismatch'}</span>
        </div>
      );
    }
  };

  return (
    <div className="glass-panel" style={{
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
      position: 'relative',
      padding: '16px'
    }}>
      {/* Widget Header & Toolbar */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '12px',
          borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
          paddingBottom: '8px',
          userSelect: 'none'
        }}
      >
        {/* Left Drag Handle Area */}
        <div
          className={isEditMode ? 'widget-drag-handle' : ''}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            flex: 1,
            cursor: isEditMode ? 'move' : 'default'
          }}
        >
          <h3
            style={{
              fontSize: '0.95rem',
              fontWeight: 600,
              color: 'var(--text-primary)',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis'
            }}
          >
            {widget.title}
          </h3>
          {isFetching && !isLoading && (
            <Loader2 size={12} style={{ animation: 'spin 1s linear infinite', color: 'var(--text-muted)' }} />
          )}
        </div>

        {/* Right Toolbar Area (not draggable) */}
        {isEditMode && (
          <div style={{ display: 'flex', gap: '6px', zIndex: 10 }}>
            <button
              onClick={handleEditClick}
              className="btn-icon"
              style={{ width: '28px', height: '28px', cursor: 'pointer' }}
              title="Configure Widget"
            >
              <Settings size={14} />
            </button>
            <button
              onClick={handleDeleteClick}
              className="btn-icon btn-danger"
              style={{ width: '28px', height: '28px', cursor: 'pointer' }}
              title="Delete Widget"
            >
              <Trash2 size={14} />
            </button>
          </div>
        )}
      </div>

      {/* Main Chart/Payload viewport */}
      <div style={{ flex: 1, minHeight: 0, position: 'relative' }}>
        {renderContent()}
      </div>

      {/* Spinner keyframes inject */}
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default WidgetWrapper;
