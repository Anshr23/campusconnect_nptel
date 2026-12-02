const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

const { connectDB } = require('./config/db');
const errorHandler = require('./middleware/errorHandler');
const seed = require('./utils/seedData');
const User = require('./models/User');

const authRoutes = require('./routes/authRoutes');
const eventRoutes = require('./routes/eventRoutes');
const registrationRoutes = require('./routes/registrationRoutes');
const analyticsRoutes = require('./routes/analyticsRoutes');
const notificationRoutes = require('./routes/notificationRoutes');

const app = express();
const PORT = process.env.PORT || 5050;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request Logger
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/registrations', registrationRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/notifications', notificationRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    project: 'CampusConnect (Event & Club Management System)',
    course: 'NPTEL - Project Management: Planning, Execution, Evaluation and Control',
    author: 'Ansh Rai (161154802723)',
    timestamp: new Date().toISOString()
  });
});

// Serve frontend build if exists
const frontendDistPath = path.join(__dirname, '../../frontend/dist');
const localPublicPath = path.join(__dirname, '../public');

if (fs.existsSync(frontendDistPath)) {
  app.use(express.static(frontendDistPath));
  app.get('*', (req, res) => {
    if (!req.url.startsWith('/api')) {
      res.sendFile(path.join(frontendDistPath, 'index.html'));
    }
  });
} else if (fs.existsSync(localPublicPath)) {
  app.use(express.static(localPublicPath));
  app.get('*', (req, res) => {
    if (!req.url.startsWith('/api')) {
      res.sendFile(path.join(localPublicPath, 'index.html'));
    }
  });
}

// Global error handler
app.use(errorHandler);

// Start server and initialize database
const startServer = async () => {
  await connectDB();

  // Auto-seed if database is empty
  const userCount = await User.countDocuments();
  if (userCount === 0) {
    console.log('⚡ Initial run detected. Auto-seeding initial college events and users...');
    await seed();
  }

  app.listen(PORT, () => {
    console.log(`
🚀 ==============================================================
🎓 CampusConnect Backend & API running at: http://localhost:${PORT}
📚 Training Project: ES-453 Project Management (NPTEL / IIT Kharagpur)
👤 Author: Ansh Rai (Roll: 161154802723)
📡 API Health Endpoint: http://localhost:${PORT}/api/health
==============================================================
    `);
  });
};

startServer().catch(err => {
  console.error('Fatal startup error:', err);
});

module.exports = app;
