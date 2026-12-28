import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import studentRoutes from './routes/studentRoutes.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';

const DB_STATES = {
  0: 'disconnected',
  1: 'connected',
  2: 'connecting',
  3: 'disconnecting'
};

export function createApp() {
  const app = express();

  app.use(
    cors({
      origin: process.env.CORS_ORIGIN || '*'
    })
  );
  app.use(express.json());

  // Lightweight request logger
  app.use((req, res, next) => {
    const start = Date.now();
    res.on('finish', () => {
      if (process.env.NODE_ENV !== 'test') {
        console.log(`${req.method} ${req.originalUrl} -> ${res.statusCode} (${Date.now() - start}ms)`);
      }
    });
    next();
  });

  // Health endpoint
  app.get('/api/health', (req, res) => {
    res.status(200).json({
      success: true,
      status: 'ok',
      database: DB_STATES[mongoose.connection.readyState] || 'unknown',
      timestamp: new Date().toISOString()
    });
  });

  // API info root route
  app.get('/', (req, res) => {
    res.status(200).json({
      success: true,
      name: 'Student Management API',
      version: '1.0.0',
      docs: {
        health: 'GET /api/health',
        list: 'GET /api/students',
        filter: 'GET /api/students?course=B.Tech&branch=CSE&minAge=20&search=rohit',
        getOne: 'GET /api/students/:id',
        create: 'POST /api/students',
        update: 'PUT /api/students/:id',
        delete: 'DELETE /api/students/:id'
      }
    });
  });

  // Resource routes
  app.use('/api/students', studentRoutes);

  // Error handling
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

export default createApp;
