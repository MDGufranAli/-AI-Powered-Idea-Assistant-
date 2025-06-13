import path from 'path';
import * as dotenv from 'dotenv-flow';

// Load environment variables
dotenv.config({
  path: path.resolve(__dirname, '..'),
});

import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import { errorHandler, notFound } from './middleware/errorMiddleware';
import ideaRoutes from './routes/ideaRoutes';
import insightRoutes from './routes/insightRoutes';
import authRoutes from './routes/authRoutes';

// Validate required environment variables
if (!process.env.MONGO_URI) {
  throw new Error('MONGO_URI environment variable is required');
}

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 7100;

// Middleware
app.use(cors({
  origin: 'http://localhost:3000', // Allow frontend origin
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

// Routes
app.use('/api/ideas', ideaRoutes);
app.use('/api/insights', insightRoutes);
app.use('/api/auth', authRoutes);

// API health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Error handling middleware
app.use(notFound);
app.use(errorHandler);

// Connect to MongoDB
const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGO_URI;
    if (!mongoUri) {
      throw new Error('MONGO_URI environment variable is not set');
    }
    const conn = await mongoose.connect(mongoUri);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error: any) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

// Start server
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
  });
});

export default app;
