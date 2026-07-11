import React from 'react';
import { Plus, Edit3, Check, Save, RotateCw, LayoutPanelLeft } from 'lucide-react';
import { useDashboardStore } from '../store/dashboardStore';

interface DashboardHeaderProps {
  onAddWidget: () => void;
  onSave: () => void;
  onReload: () => void;
  isSaving: boolean;
}

export const DashboardHeader: React.FC<DashboardHeaderProps> = ({
  onAddWidget,
  onSave,
  onReload,
  isSaving
}) => {
  const { dashboard, isEditMode, setIsEditMode } = useDashboardStore();

  return (
    <header className="glass-panel" style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '16px 24px',
      marginBottom: '24px',
      borderBottom: '1px solid var(--panel-border)'
    }}>
      {/* Title */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{
          background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
          width: '40px',
          height: '40px',
          borderRadius: '10px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 12px rgba(99, 102, 241, 0.3)'
        }}>
          <LayoutPanelLeft size={20} color="white" />
        </div>
        <div>
          <h1 style={{ fontSize: '1.2rem', fontWeight: 700, letterSpacing: '-0.02em', margin: 0 }}>
            {dashboard ? dashboard.name : 'Initializing...'}
          </h1>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: 0 }}>
            Clean Architecture &bull; Extensible Widget Engine
          </p>
        </div>
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        {dashboard && (
          <>
            {/* Toggle edit layout */}
            <button
              onClick={() => setIsEditMode(!isEditMode)}
              className={`btn ${isEditMode ? 'btn-primary' : 'btn-secondary'}`}
              style={{
                boxShadow: isEditMode ? '0 0 15px rgba(99,102,241,0.4)' : 'none'
              }}
            >
              {isEditMode ? (
                <>
                  <Check size={16} /> Finish Customizing
                </>
              ) : (
                <>
                  <Edit3 size={16} /> Customize Layout
                </>
              )}
            </button>

            {/* Add Widget */}
            {isEditMode && (
              <button onClick={onAddWidget} className="btn btn-primary" style={{ background: 'var(--secondary)', boxShadow: '0 4px 12px var(--secondary-glow)' }}>
                <Plus size={16} /> Add Widget
              </button>
            )}

            {/* Save Config */}
            <button
              onClick={onSave}
              disabled={isSaving}
              className="btn btn-secondary"
              style={{
                opacity: isSaving ? 0.7 : 1,
                cursor: isSaving ? 'not-allowed' : 'pointer'
              }}
            >
              <Save size={16} />
              {isSaving ? 'Saving...' : 'Save Layout'}
            </button>

            {/* Reload State */}
            <button onClick={onReload} className="btn-icon" title="Reload Dashboard Config">
              <RotateCw size={16} />
            </button>
          </>
        )}
      </div>
    </header>
  );
};

export default DashboardHeader;
