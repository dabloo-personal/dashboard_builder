import { z } from 'zod';

const WidgetLayoutSchema = z.object({
  x: z.number().int().min(0),
  y: z.number().int().min(0),
  w: z.number().int().positive(),
  h: z.number().int().positive()
});

const WidgetSchema = z.object({
  id: z.string().uuid()
    .or(z.string().min(1)), // Support custom UUID or custom string keys
  type: z.enum(['line', 'bar', 'scatter', 'treemap', 'pie']),
  title: z.string().min(1, 'Widget title must not be empty'),
  datasource: z.string().min(1, 'Datasource must be specified'),
  layout: WidgetLayoutSchema,
  settings: z.record(z.any()).default({})
});

export const CreateDashboardSchema = z.object({
  body: z.object({
    name: z.string().min(1, 'Dashboard name must be at least 1 character long'),
    widgets: z.array(WidgetSchema).optional().default([])
  })
});

export const UpdateDashboardSchema = z.object({
  body: z.object({
    name: z.string().min(1).optional(),
    widgets: z.array(WidgetSchema).optional()
  })
});

export const WidgetDataQuerySchema = z.object({
  query: z.object({
    type: z.enum(['line', 'bar', 'scatter', 'treemap','pie'], {
      errorMap: () => ({ message: "Type parameter must be 'line', 'bar', 'scatter', 'treemap', or 'pie'" })
    }),
    seed: z.string().regex(/^\d+$/).transform(val => parseInt(val, 10)).optional(),
    points: z.string().regex(/^\d+$/).transform(val => parseInt(val, 10)).optional()
  })
});

export type CreateDashboardInput = z.infer<typeof CreateDashboardSchema>;
export type UpdateDashboardInput = z.infer<typeof UpdateDashboardSchema>;
