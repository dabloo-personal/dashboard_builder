# Architectural Decision Record (ADR)

## Context & Architecture Decisions

This document details the architectural decisions made for the Scalable Dashboard Builder POC, detailing library choices and patterns.

---

### 1. State Management: Why Zustand?
* **Decoupled Render Performance**: Zustand allows us to select specific slices of state (`useDashboardStore(state => state.isEditMode)`) with fine-grained control. Unlike React Context, updating layout coordinates for widget A does not trigger component updates for widget B, preventing frame rate drops during dragging/resizing.
* **Minimal Boilerplate**: Zustand provides simple hooks without the complex boilerplate of Redux (actions, reducers, sagas), keeping code human-readable and clean.
* **No Provider Wrapper Nesting**: It manages the store completely outside the React DOM tree, meaning state can easily be accessed from anywhere.

---

### 2. Visualization Library: Why Recharts?
* **React Native Integration**: Recharts is built specifically for React, using declarative JSX components (`<LineChart>`, `<XAxis>`).
* **Responsive Viewports**: It includes built-in `<ResponsiveContainer>` wrappers which auto-adjust sizes, which fits perfectly with `react-grid-layout` drag-and-resize events.
* **SVGs vs Canvas**: It renders components as SVGs, which makes inspecting elements, styling them with CSS variables, and building sleek glassmorphic custom tooltip templates straightforward.

---

### 3. Database: Why MongoDB & Mongoose?
* **Flexible Document Schemas**: Dashboard widget configurations are highly polymorphic (e.g., Line charts require line colors and axis labels; Treemaps require hierarchy depths). MongoDB's document model allows us to store these varying configurations as sub-documents without complex relational tables or extensive joins.
* **Mongoose Schema Enforcement**: Mongoose provides built-in validation rules and middleware lifecycle hooks, enabling type-safe mappings of our shared TypeScript interfaces to the database layer.

---

### 4. Code Pattern: Why the Registry Pattern?
* **Open-Closed Principle (SOLID)**: Core rendering code is closed to modifications. Adding a fifth or sixth chart type (e.g., Pie chart) does not require editing the dashboard grid shell.
* **Decoupling rendering from definitions**: To add a new chart type, a developer only needs to:
  1. Create the chart component under `widgets/`.
  2. Implement the dataset transformation utility.
  3. Register it with the `widgetRegistry` mapping.
  4. Create a backend data generator and link it in the backend registry.

---

## Data Drift Strategies in Production

If this system were connected to a live production stream (e.g. Apache Kafka, WebSockets, IoT events), the raw data structure or statistical range might shift over time (Data Drift). To prevent dashboard crashes and maintain accuracy:

### 1. Robust Schema Sanitization (API Level)
* Enforce schema checks on all incoming JSON payloads using **Zod**. If a payload contains unexpected or new keys, Zod will either strip them out (strict mode disabled) or identify the drift early.
* Set safe fallbacks (e.g., if a temporal value is null or malformed, default to the current timestamp; if a categorical value is missing, map it to `"Unknown"`).

### 2. Dynamic Domain Scales (Visualization Level)
* Avoid hardcoding chart domains (e.g. `domain={[0, 100]}`). Use Recharts dynamic domain scaling:
  ```tsx
  <YAxis domain={['auto', 'auto']} />
  ```
  This ensures that if transaction volumes spike from 100 to 100,000, the line continues to render inside viewable margins.

### 3. Outlier and Anomaly Filtering (Transformation Level)
* Implement anomaly boundaries in the frontend transformers (`transformers.ts`).
* For example, if a scatter plot coordinates represent latency, filter out extreme timeout numbers (e.g., `value > 999999`) or display them separately as a "system anomaly warning indicator" rather than distorting the scale of the rest of the layout.

### 4. Versioned Payload Contracts
* Expose endpoints with version prefixes (e.g. `/api/v1/widgets/:id/data`, `/api/v2/widgets/:id/data`).
* This enables teams to update database models or event streaming pipelines without breaking legacy widgets still expecting the older format.
