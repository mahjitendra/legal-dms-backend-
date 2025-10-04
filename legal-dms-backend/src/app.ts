import express, { Application, Request, Response } from 'express';
import dotenv from 'dotenv';

dotenv.config();

const app: Application = express();

app.use(express.json());

import { errorMiddleware } from './api/v1/middlewares/error.middleware';
import authRoutes from './api/v1/routes/auth.routes';

app.get('/', (req: Request, res: Response) => {
  res.send('Legal DMS API is running...');
});

// API V1 Routes
app.use('/api/v1/auth', authRoutes);

// This must be the last middleware to catch all errors
app.use(errorMiddleware);

export default app;