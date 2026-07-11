import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { X } from 'lucide-react';
import { IWidget } from '@shared/types';
import { useDashboardStore } from '../store/dashboardStore';

// Validation schema using Zod
const WidgetFormSchema = z.object({
  title: z.string().min(1, 'Widget title is required'),
  type: z.enum(['line', 'bar', 'scatter', 'treemap','pie']),
  color: z.string().regex(/^#[0-9A-Fa-f]{6}$/, 'Must be a valid hex color code (e.g. #6366f1)'),
  showGrid: z.boolean().default(true),
  xAxisLabel: z.string().optional().default(''),
  yAxisLabel: z.string().optional().default(''),
  legendPosition: z.enum(['top', 'bottom', 'hidden']).default('bottom')
});

type WidgetFormValues = z.input<typeof WidgetFormSchema>;

interface WidgetConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
  editingWidget: IWidget | null; // null if creating a new widget
}

export const WidgetConfigModal: React.FC<WidgetConfigModalProps> = ({ isOpen, onClose, editingWidget }) => {
  const addWidget = useDashboardStore((state) => state.addWidget);
  const updateWidget = useDashboardStore((state) => state.updateWidget);
  const widgets = useDashboardStore((state) => state.widgets);

  const [useCustomData, setUseCustomData] = useState<boolean>(false);
  const [customData, setCustomData] = useState<any[]>([]);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors }
  } = useForm<WidgetFormValues>({
    resolver: zodResolver(WidgetFormSchema),
    defaultValues: {
      title: '',
      type: 'line',
      color: '#6366f1',
      showGrid: true,
      xAxisLabel: '',
      yAxisLabel: '',
      legendPosition: 'bottom'
    }
  });

  const selectedType = watch('type');
  const watchedColor = watch('color') || '#6366f1';
  const isHex = (color: string) => /^#[0-9A-Fa-f]{6}$/.test(color);
  const pickerColor = isHex(watchedColor) ? watchedColor : '#6366f1';

  const loadDefaultCustomData = (type: string) => {
    if (type === 'bar') {
      setCustomData([
        { label: 'Europe', value: 120 },
        { label: 'Asia Pacific', value: 80 },
        { label: 'Latin America', value: 50 },
        { label: 'Middle East & Africa', value: 30 }
      ]);
    } else if (type === 'line') {
      setCustomData([
        { date: '2026-07-01', value: 45 },
        { date: '2026-07-02', value: 52 },
        { date: '2026-07-03', value: 49 },
        { date: '2026-07-04', value: 63 }
      ]);
    } else if (type === 'scatter') {
      setCustomData([
        { x: 10, y: 15 },
        { x: 25, y: 35 },
        { x: 40, y: 30 },
        { x: 60, y: 75 }
      ]);
    } else if (type === 'treemap') {
      setCustomData([
        { name: 'Europe', value: 120 },
        { name: 'Asia Pacific', value: 80 },
        { name: 'Latin America', value: 50 },
        { name: 'Middle East & Africa', value: 30 }
      ]);
    }
    else if (type === 'pie') {
      setCustomData([
        { label: 'Europe', value: 120 },
        { label: 'Asia Pacific', value: 80 },
        { label: 'Latin America', value: 50 },
        { label: 'Middle East & Africa', value: 30 }
      ]);
    }   
  };

  // Load existing values if we are editing
  useEffect(() => {
    if (!isOpen) return;

    if (editingWidget) {
      reset({
        title: editingWidget.title,
        type: editingWidget.type,
        color: editingWidget.settings.color || '#6366f1',
        showGrid: editingWidget.settings.showGrid !== false,
        xAxisLabel: editingWidget.settings.xAxisLabel || '',
        yAxisLabel: editingWidget.settings.yAxisLabel || '',
        legendPosition: editingWidget.settings.legendPosition || 'bottom'
      });

      const isCustom = !!editingWidget.settings.useCustomData;
      setUseCustomData(isCustom);

      if (isCustom && editingWidget.settings.customData) {
        const savedData = editingWidget.settings.customData;
        if (editingWidget.type === 'treemap' && savedData && savedData.children) {
          setCustomData(savedData.children);
        } else {
          setCustomData(savedData || []);
        }
      } else {
        loadDefaultCustomData(editingWidget.type);
      }
    } else {
      reset({
        title: '',
        type: 'line',
        color: '#6366f1',
        showGrid: true,
        xAxisLabel: '',
        yAxisLabel: '',
        legendPosition: 'bottom'
      });
      setUseCustomData(false);
      loadDefaultCustomData('line');
    }
  }, [editingWidget, reset, isOpen]);

  // Reset custom data when widget type changes
  useEffect(() => {
    if (!isOpen) return;
    if (editingWidget && editingWidget.type === selectedType) {
      // Keep editing widget's values
      return;
    }
    loadDefaultCustomData(selectedType);
  }, [selectedType, isOpen]);

  if (!isOpen) return null;

  const handleAddRow = () => {
    if (selectedType === 'bar') {
      setCustomData([...customData, { label: '', value: 0 }]);
    } else if (selectedType === 'line') {
      setCustomData([...customData, { date: '', value: 0 }]);
    } else if (selectedType === 'scatter') {
      setCustomData([...customData, { x: 0, y: 0 }]);
    } else if (selectedType === 'treemap') {
      setCustomData([...customData, { name: '', value: 0 }]);
    }else if (selectedType === 'pie') {
      setCustomData([...customData, { label: '', value: 0 }]);
    }
  };

  const handleUpdateRow = (index: number, key: string, val: any) => {
    const updated = [...customData];
    updated[index] = { ...updated[index], [key]: val };
    setCustomData(updated);
  };

  const handleRemoveRow = (index: number) => {
    setCustomData(customData.filter((_, idx) => idx !== index));
  };

  const onSubmit = (values: WidgetFormValues) => {
    let finalCustomData: any = useCustomData ? customData : undefined;
    if (useCustomData && selectedType === 'treemap') {
      finalCustomData = {
        name: 'Global',
        children: customData
      };
    }

    if (editingWidget) {
      // Update widget logic
      updateWidget(editingWidget.id, {
        title: values.title,
        type: values.type,
        datasource: `/widgets/${editingWidget.id}/data`,
        settings: {
          color: values.color,
          showGrid: values.showGrid,
          xAxisLabel: values.xAxisLabel,
          yAxisLabel: values.yAxisLabel,
          legendPosition: values.legendPosition,
          useCustomData,
          customData: finalCustomData
        }
      });
    } else {
      // Determine next widget position
      let nextX = 0;
      let nextY = 0;

      if (widgets.length > 0) {
        let maxY = 0;
        widgets.forEach(w => {
          const bottom = w.layout.y + w.layout.h;
          if (bottom > maxY) {
            maxY = bottom;
          }
        });

        const bottomRowY = maxY - 4;
        const leftOccupied = widgets.some(w => w.layout.y === bottomRowY && w.layout.x === 0);
        const rightOccupied = widgets.some(w => w.layout.y === bottomRowY && w.layout.x >= 6);

        if (leftOccupied && !rightOccupied) {
          nextX = 6;
          nextY = bottomRowY;
        } else {
          nextX = 0;
          nextY = maxY;
        }
      }

      // Create new widget
      const newId = `widget-${crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substr(2, 9)}`;
      const newWidget: IWidget = {
        id: newId,
        type: values.type,
        title: values.title,
        datasource: `/widgets/${newId}/data`,
        layout: {
          x: nextX,
          y: nextY,
          w: 6,
          h: 4
        },
        settings: {
          color: values.color,
          showGrid: values.showGrid,
          xAxisLabel: values.xAxisLabel,
          yAxisLabel: values.yAxisLabel,
          legendPosition: values.legendPosition,
          useCustomData,
          customData: finalCustomData
        }
      };
      addWidget(newWidget);
    }
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content glass-panel" style={{ color: 'var(--text-primary)' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>
            {editingWidget ? 'Configure Widget Settings' : 'Assemble New Widget'}
          </h2>
          <button onClick={onClose} className="btn-icon" style={{ borderRadius: '50%' }}>
            <X size={18} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="form-group">
            <label className="form-label">Widget Title</label>
            <input
              type="text"
              className="form-input"
              placeholder="e.g. Regional Revenues"
              {...register('title')}
            />
            {errors.title && <p className="error-text">{errors.title.message}</p>}
          </div>

          <div className="form-group">
            <label className="form-label">Visualization Layout Type</label>
            <select className="form-select" {...register('type')} disabled={!!editingWidget}>
              <option value="line">Line Chart (Temporal Series)</option>
              <option value="bar">Bar Chart (Categorical)</option>
              <option value="scatter">Scatter Plot (Relational)</option>
              <option value="treemap">Treemap (Hierarchical)</option>
              <option value="pie">Pie Chart (Proportional)</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Theme Color Accent (Hex)</label>
            <div style={{ display: 'flex', gap: '8px' }}>
              <input
                type="color"
                style={{ width: '46px', height: '46px', border: 'none', background: 'transparent', cursor: 'pointer' }}
                value={pickerColor}
                onChange={(e) => setValue('color', e.target.value)}
              />
              <input
                type="text"
                className="form-input"
                placeholder="#6366f1"
                {...register('color')}
              />
            </div>
            {errors.color && <p className="error-text">{errors.color.message}</p>}
          </div>

          {selectedType !== 'treemap' && selectedType !== 'pie' && (
            <>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className="form-group">
                  <label className="form-label">X-Axis Label</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g. Month"
                    {...register('xAxisLabel')}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Y-Axis Label</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g. Sales"
                    {...register('yAxisLabel')}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', alignItems: 'center', marginBottom: '20px' }}>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Legend Placement</label>
                  <select className="form-select" {...register('legendPosition')}>
                    <option value="bottom">Bottom</option>
                    <option value="top">Top</option>
                    <option value="hidden">Hidden</option>
                  </select>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', paddingTop: '22px' }}>
                  <input
                    type="checkbox"
                    id="showGrid"
                    style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                    {...register('showGrid')}
                  />
                  <label htmlFor="showGrid" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', cursor: 'pointer', userSelect: 'none' }}>
                    Render Grid Lines
                  </label>
                </div>
              </div>
            </>
          )}

          {/* Data Source Configuration */}
          <div className="form-group" style={{ marginTop: '20px', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '16px' }}>
            <label className="form-label" style={{ fontWeight: 600 }}>Data Source Configuration</label>
            <div style={{ display: 'flex', gap: '20px', marginTop: '8px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                <input
                  type="radio"
                  name="dataSourceMode"
                  checked={!useCustomData}
                  onChange={() => setUseCustomData(false)}
                  style={{ width: '16px', height: '16px', cursor: 'pointer' }}
                />
                Mock Stream API (Default)
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                <input
                  type="radio"
                  name="dataSourceMode"
                  checked={useCustomData}
                  onChange={() => setUseCustomData(true)}
                  style={{ width: '16px', height: '16px', cursor: 'pointer' }}
                />
                Custom Data Points
              </label>
            </div>
          </div>

          {useCustomData && (
            <div className="form-group" style={{ marginTop: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <label className="form-label" style={{ margin: 0 }}>Configure Data Points</label>
                <button
                  type="button"
                  onClick={handleAddRow}
                  className="btn btn-secondary"
                  style={{ padding: '4px 10px', fontSize: '0.75rem' }}
                >
                  + Add Point
                </button>
              </div>
              <div style={{ maxHeight: '180px', overflowY: 'auto', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '6px', padding: '8px' }}>
                {customData.length === 0 ? (
                  <div style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem', padding: '16px' }}>
                    No data points. Click "Add Point" to create one.
                  </div>
                ) : (
                  customData.map((row, idx) => (
                    <div key={idx} style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '8px' }}>
                      {selectedType === 'bar' && (
                        <>
                          <input
                            type="text"
                            placeholder="Label (e.g. Europe)"
                            value={row.label || ''}
                            onChange={(e) => handleUpdateRow(idx, 'label', e.target.value)}
                            className="form-input"
                            style={{ flex: 2, padding: '6px 10px', fontSize: '0.85rem' }}
                          />
                          <input
                            type="number"
                            placeholder="Value"
                            value={row.value !== undefined ? row.value : ''}
                            onChange={(e) => handleUpdateRow(idx, 'value', parseFloat(e.target.value) || 0)}
                            className="form-input"
                            style={{ flex: 1, padding: '6px 10px', fontSize: '0.85rem' }}
                          />
                        </>
                      )}
                      {selectedType === 'pie' && (
                        <>
                          <input
                            type="text"
                            placeholder="Label (e.g. Europe)"
                            value={row.label || ''}
                            onChange={(e) => handleUpdateRow(idx, 'label', e.target.value)}
                            className="form-input"
                            style={{ flex: 2, padding: '6px 10px', fontSize: '0.85rem' }}
                          />
                          <input
                            type="number"
                            placeholder="Value"
                            value={row.value !== undefined ? row.value : ''}
                            onChange={(e) => handleUpdateRow(idx, 'value', parseFloat(e.target.value) || 0)}
                            className="form-input"
                            style={{ flex: 1, padding: '6px 10px', fontSize: '0.85rem' }}
                          />
                        </>
                      )}
                      {selectedType === 'line' && (
                        <>
                          <input
                            type="text"
                            placeholder="Date (e.g. 2026-07-01)"
                            value={row.date || ''}
                            onChange={(e) => handleUpdateRow(idx, 'date', e.target.value)}
                            className="form-input"
                            style={{ flex: 2, padding: '6px 10px', fontSize: '0.85rem' }}
                          />
                          <input
                            type="number"
                            placeholder="Value"
                            value={row.value !== undefined ? row.value : ''}
                            onChange={(e) => handleUpdateRow(idx, 'value', parseFloat(e.target.value) || 0)}
                            className="form-input"
                            style={{ flex: 1, padding: '6px 10px', fontSize: '0.85rem' }}
                          />
                        </>
                      )}
                      {selectedType === 'scatter' && (
                        <>
                          <input
                            type="number"
                            placeholder="X Value"
                            value={row.x !== undefined ? row.x : ''}
                            onChange={(e) => handleUpdateRow(idx, 'x', parseFloat(e.target.value) || 0)}
                            className="form-input"
                            style={{ flex: 1, padding: '6px 10px', fontSize: '0.85rem' }}
                          />
                          <input
                            type="number"
                            placeholder="Y Value"
                            value={row.y !== undefined ? row.y : ''}
                            onChange={(e) => handleUpdateRow(idx, 'y', parseFloat(e.target.value) || 0)}
                            className="form-input"
                            style={{ flex: 1, padding: '6px 10px', fontSize: '0.85rem' }}
                          />
                        </>
                      )}
                      {selectedType === 'treemap' && (
                        <>
                          <input
                            type="text"
                            placeholder="Name (e.g. Europe)"
                            value={row.name || ''}
                            onChange={(e) => handleUpdateRow(idx, 'name', e.target.value)}
                            className="form-input"
                            style={{ flex: 2, padding: '6px 10px', fontSize: '0.85rem' }}
                          />
                          <input
                            type="number"
                            placeholder="Value"
                            value={row.value !== undefined ? row.value : ''}
                            onChange={(e) => handleUpdateRow(idx, 'value', parseFloat(e.target.value) || 0)}
                            className="form-input"
                            style={{ flex: 1, padding: '6px 10px', fontSize: '0.85rem' }}
                          />
                        </>
                      )}
                      <button
                        type="button"
                        onClick={() => handleRemoveRow(idx)}
                        className="btn btn-icon btn-danger"
                        style={{ width: '28px', height: '28px', flexShrink: 0, padding: 0 }}
                      >
                        <X size={14} />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* Action buttons */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '28px', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '16px' }}>
            <button type="button" onClick={onClose} className="btn btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {editingWidget ? 'Save Config' : 'Create Widget'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default WidgetConfigModal;
