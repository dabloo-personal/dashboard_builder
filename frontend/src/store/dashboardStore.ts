import { create } from 'zustand';
import { IDashboard, IWidget } from '@shared/types';

interface DashboardState {
  dashboard: IDashboard | null;
  widgets: IWidget[];
  isEditMode: boolean;
  isLoading: boolean;
  error: string | null;
  
  // Actions
  setDashboard: (dashboard: IDashboard | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setIsEditMode: (mode: boolean) => void;
  
  addWidget: (widget: IWidget) => void;
  removeWidget: (id: string) => void;
  updateWidget: (id: string, updatedWidget: Partial<IWidget>) => void;
  updateLayouts: (layouts: Array<{ i: string; x: number; y: number; w: number; h: number }>) => void;
}

export const useDashboardStore = create<DashboardState>((set) => ({
  dashboard: null,
  widgets: [],
  isEditMode: false,
  isLoading: false,
  error: null,

  setDashboard: (dashboard) => {
    set({
      dashboard,
      widgets: dashboard ? [...dashboard.widgets] : [],
      error: null
    });
  },

  setLoading: (loading) => set({ isLoading: loading }),
  
  setError: (error) => set({ error }),
  
  setIsEditMode: (mode) => set({ isEditMode: mode }),

  addWidget: (widget) => set((state) => {
    if (!state.dashboard) return state;
    const updatedWidgets = [...state.widgets, widget];
    return {
      widgets: updatedWidgets,
      dashboard: { ...state.dashboard, widgets: updatedWidgets }
    };
  }),

  removeWidget: (id) => set((state) => {
    if (!state.dashboard) return state;
    const updatedWidgets = state.widgets.filter((w) => w.id !== id);
    return {
      widgets: updatedWidgets,
      dashboard: { ...state.dashboard, widgets: updatedWidgets }
    };
  }),

  updateWidget: (id, updatedFields) => set((state) => {
    if (!state.dashboard) return state;
    const updatedWidgets = state.widgets.map((w) => {
      if (w.id === id) {
        return {
          ...w,
          ...updatedFields,
          // Deep merge settings if needed
          settings: { ...w.settings, ...(updatedFields.settings || {}) }
        };
      }
      return w;
    });
    return {
      widgets: updatedWidgets,
      dashboard: { ...state.dashboard, widgets: updatedWidgets }
    };
  }),

  updateLayouts: (newLayouts) => set((state) => {
    if (!state.dashboard) return state;
    let changed = false;
    const updatedWidgets = state.widgets.map((w) => {
      const matched = newLayouts.find((l) => l.i === w.id);
      if (matched) {
        // Compare values to prevent unnecessary updates
        if (
          w.layout.x !== matched.x ||
          w.layout.y !== matched.y ||
          w.layout.w !== matched.w ||
          w.layout.h !== matched.h
        ) {
          changed = true;
          return {
            ...w,
            layout: {
              x: matched.x,
              y: matched.y,
              w: matched.w,
              h: matched.h
            }
          };
        }
      }
      return w;
    });

    if (!changed) return {}; // Skip state update if no widget actually shifted

    return {
      widgets: updatedWidgets,
      dashboard: { ...state.dashboard, widgets: updatedWidgets }
    };
  })
}));
