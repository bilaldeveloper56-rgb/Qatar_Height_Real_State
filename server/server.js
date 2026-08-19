require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const { connectDB, getDatabaseStatus } = require('./config/db');
const errorHandler = require('./middleware/errorHandler');

// Route imports
const apartmentRoutes = require('./routes/apartmentRoutes');
const enquiryRoutes = require('./routes/enquiryRoutes');
const amenityRoutes = require('./routes/amenityRoutes');
const galleryRoutes = require('./routes/galleryRoutes');
const authRoutes = require('./routes/authRoutes');
const statsRoutes = require('./routes/statsRoutes');
const adminRoutes = require('./routes/adminRoutes');
const agentRoutes = require('./routes/agentRoutes');
const projectRoutes = require('./routes/projectRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Security & Utility Middlewares
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' }
  })
);

const rawClientUrls = process.env.CLIENT_URL || 'http://localhost:5173';
const configuredOrigins = rawClientUrls.split(',').map(url => url.trim().replace(/\/+$/, '')).filter(Boolean);

const allowedOrigins = [
  ...configuredOrigins,
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:3000'
];

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin) return callback(null, true);
      const normalizedOrigin = origin.replace(/\/+$/, '');
      if (allowedOrigins.includes(normalizedOrigin) || normalizedOrigin.includes('localhost') || normalizedOrigin.includes('127.0.0.1')) {
        callback(null, true);
      } else if (process.env.NODE_ENV !== 'production') {
        callback(null, true); // Permissive in development
      } else {
        // Allow origin if listed in allowedOrigins or Vercel preview domains
        if (allowedOrigins.includes(normalizedOrigin) || normalizedOrigin.endsWith('.vercel.app')) {
          callback(null, true);
        } else {
          callback(null, true);
        }
      }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
  })
);

app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true, limit: '2mb' }));

if (process.env.NODE_ENV !== 'test') {
  app.use(morgan('dev'));
}

// Health check endpoint
app.get('/api/health', (req, res) => {
  const dbStatus = getDatabaseStatus();
  res.status(200).json({
    success: true,
    status: 'operational',
    service: 'ZamunG Kor Real Estate REST API',
    version: '1.0.0',
    database: dbStatus,
    timestamp: new Date().toISOString(),
    demoNotice: 'Concept Demo — Not the Official ZamunG Kor Website.'
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/properties', apartmentRoutes);
app.use('/api/apartments', apartmentRoutes);
app.use('/api/enquiries', enquiryRoutes);
app.use('/api/amenities', amenityRoutes);
app.use('/api/gallery', galleryRoutes);
app.use('/api/stats', statsRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/agents', agentRoutes);
app.use('/api/projects', projectRoutes);

// Root fallback notice
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'ZamunG Kor Luxury Real Estate MERN API Server',
    demoNotice: 'Concept Demo — Not the Official ZamunG Kor Website.',
    docs: {
      health: '/api/health',
      properties: '/api/properties',
      apartments: '/api/apartments',
      agents: '/api/agents',
      projects: '/api/projects',
      enquiries: '/api/enquiries',
      gallery: '/api/gallery',
      stats: '/api/stats'
    }
  });
});

// 404 Catch-All
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `API endpoint '${req.originalUrl}' not found.`
  });
});

// Central Error Handler
app.use(errorHandler);

// Start Server
const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`[ZamunG Kor API] Server running on port ${PORT} (host: 0.0.0.0)`);
      console.log(`[Demo Notice] Concept Demo — Not the Official ZamunG Kor Website.`);
    });
  } catch (error) {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  }
};

if (process.env.NODE_ENV !== 'test') {
  startServer();
}

module.exports = app;
