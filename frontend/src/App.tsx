import React, { useEffect, useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useDashboardStore } from './store/dashboardStore';
import { api } from './services/api';
import DashboardHeader from './components/DashboardHeader';
import DashboardGrid from './components/DashboardGrid';
import WidgetConfigModal from './components/WidgetConfigModal';
import { IWidget } from '@shared/types';
import { Loader2, ServerCrash } from 'lucide-react';

const queryClient = new QueryClient();

const DashboardContent: React.FC = () => {
  const { dashboard, widgets, setDashboard, isLoading, error, setLoading, setError } = useDashboardStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingWidget, setEditingWidget] = useState<IWidget | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  // Initialize/Load dashboard data
  const loadDashboard = async () => {
    setLoading(true);
    setError(null);
    try {
      // Get all dashboards
      const res = await api.get('/dashboards');
      const dashboards = res.data.data;

      if (dashboards.length > 0) {
        setDashboard(dashboards[0]);
      } else {
        setError('No dashboards found. Please restart the backend server to self-seed the default dashboard.');
      }
    } catch (err: any) {
      console.error('[Load Dashboard Error]:', err);
      setError(err?.response?.data?.message || err?.message || 'Failed to connect to the backend API.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const handleSave = async () => {
    if (!dashboard || !dashboard._id) return;
    setIsSaving(true);
    try {
      const res = await api.put(`/dashboards/${dashboard._id}`, {
        name: dashboard.name,
        widgets: widgets
      });
      setDashboard(res.data.data);
      alert('Dashboard configuration saved successfully to MongoDB!');
    } catch (err: any) {
      console.error('[Save Dashboard Error]:', err);
      alert('Failed to save dashboard: ' + (err?.response?.data?.message || err?.message));
    } finally {
      setIsSaving(false);
    }
  };

  const handleEditWidget = (widget: IWidget) => {
    setEditingWidget(widget);
    setIsModalOpen(true);
  };

  const handleAddWidgetClick = () => {
    setEditingWidget(null);
    setIsModalOpen(true);
  };

  if (isLoading && !dashboard) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', gap: '16px', background: 'var(--bg-gradient)' }}>
        <Loader2 size={48} className="animate-spin" style={{ animation: 'spin 1s linear infinite', color: 'var(--primary)' }} />
        <span style={{ fontSize: '1rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
          Hydrating dashboard environment...
        </span>
      </div>
    );
  }

  if (error && !dashboard) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', gap: '20px', background: 'var(--bg-gradient)', padding: '24px', textAlign: 'center' }}>
        <div style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.2)', padding: '24px', borderRadius: '16px', maxWidth: '450px' }}>
          <ServerCrash size={48} color="var(--danger)" style={{ margin: '0 auto 16px auto' }} />
          <h3 style={{ fontSize: '1.2rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '8px' }}>Backend connection failed</h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '20px' }}>
            {error}
          </p>
          <button onClick={loadDashboard} className="btn btn-primary" style={{ width: '100%' }}>
            Retry Handshake Connection
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      {/* Dashboard Shell Topbar */}
      <DashboardHeader
        onAddWidget={handleAddWidgetClick}
        onSave={handleSave}
        onReload={loadDashboard}
        isSaving={isSaving}
      />

      {/* Grid Canvas */}
      <main style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
        <DashboardGrid onEditWidget={handleEditWidget} />
      </main>

      {/* Settings configuration form */}
      <WidgetConfigModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        editingWidget={editingWidget}
      />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <DashboardContent />
    </QueryClientProvider>
  );
};

export default App;
