import dotenv from 'dotenv';
import mongoose from 'mongoose';
import app from './app';
import DashboardModel from './models/Dashboard';

dotenv.config();

const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/dashboard_builder';

const DEFAULT_DASHBOARD = {
  name: "Operations Overview Dashboard",
  widgets: [
    {
      id: "widget-line-1",
      type: "line",
      title: "Active Web sessions & Client Hits",
      datasource: "/widgets/widget-line-1/data",
      layout: { x: 0, y: 0, w: 6, h: 4 },
      settings: {
        color: "#6366f1",
        showGrid: true,
        xAxisLabel: "Date Range",
        yAxisLabel: "RPM",
        legendPosition: "bottom"
      }
    },
    {
      id: "widget-bar-1",
      type: "bar",
      title: "Global Distribution Centers",
      datasource: "/widgets/widget-bar-1/data",
      layout: { x: 6, y: 0, w: 6, h: 4 },
      settings: {
        color: "#0ea5e9",
        showGrid: true,
        xAxisLabel: "Continent Office",
        yAxisLabel: "Employees count",
        legendPosition: "bottom"
      }
    },
    {
      id: "widget-scatter-1",
      type: "scatter",
      title: "Transaction Size vs Latency correlation",
      datasource: "/widgets/widget-scatter-1/data",
      layout: { x: 0, y: 4, w: 6, h: 4 },
      settings: {
        color: "#ec4899",
        showGrid: true,
        xAxisLabel: "Payload Size (KB)",
        yAxisLabel: "Response (ms)",
        legendPosition: "bottom"
      }
    },
    {
      id: "widget-treemap-1",
      type: "treemap",
      title: "Organization Resource Allocation Matrix",
      datasource: "/widgets/widget-treemap-1/data",
      layout: { x: 6, y: 4, w: 6, h: 4 },
      settings: {
        color: "#10b981"
      }
    }
  ]
};

async function seedDatabase() {
  try {
    const count = await DashboardModel.countDocuments();
    if (count === 0) {
      console.log('[Seeder]: Database is empty. Seeding default Operations dashboard...');
      await DashboardModel.create(DEFAULT_DASHBOARD);
      console.log('[Seeder]: Default dashboard seeded successfully.');
    }
  } catch (error) {
    console.error('[Seeder]: Error checking or seeding database:', error);
  }
}

// Connect to MongoDB
console.log('Connecting to MongoDB...', MONGODB_URI);
mongoose
  .connect(MONGODB_URI)
  .then(async () => {
    console.log('Successfully connected to MongoDB Database.');
    // Seed database
    await seedDatabase();
    
    // Start Server
    app.listen(PORT, () => {
      console.log(`Server is running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Error connecting to MongoDB:', error);
    process.exit(1);
  });
