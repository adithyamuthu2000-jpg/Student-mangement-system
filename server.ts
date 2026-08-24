import express from 'express';
import path from 'path';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { createServer as createViteServer } from 'vite';
import studentRoutes from './backend/routes/studentRoutes';
import dashboardRoutes from './backend/routes/dashboardRoutes';
import { errorHandler } from './backend/middleware/errorHandler';

dotenv.config();

const app = express();
const PORT = 3000;

// Enable CORS for frontend requests
app.use(
  cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

// Body parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connect to MongoDB if URI is configured
const MONGODB_URI = process.env.MONGODB_URI;
if (MONGODB_URI) {
  mongoose
    .connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 3000,
    })
    .then(() => {
      console.log(' Successfully connected to MongoDB database.');
    })
    .catch((err) => {
      console.log(
        ' MongoDB connection note (using resilient memory store):',
        err.message
      );
    });
} else {
  console.log(
    ' No MONGODB_URI provided. Running in zero-config resilient mode with sample data.'
  );
}

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    system: 'Student Management System API',
    database: mongoose.connection.readyState === 1 ? 'MongoDB Connected' : 'In-Memory Store Active',
    timestamp: new Date().toISOString(),
  });
});

// REST API Routes
app.use('/api/students', studentRoutes);
app.use('/api/dashboard', dashboardRoutes);

// Global Error Handler
app.use(errorHandler);

async function startServer() {
  // Vite middleware in development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(` Student Management System server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
