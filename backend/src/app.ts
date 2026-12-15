import cors from 'cors';
import express, { Request, Response } from 'express';
import { categoriesRouter } from './routes/categories';
import { productsRouter } from './routes/products';

export function createApp() {
  const app = express();

  const corsOrigin = process.env.CORS_ORIGIN;
  app.use(
    cors({
      origin: corsOrigin ? corsOrigin.split(',').map((origin) => origin.trim()) : true,
      credentials: true,
    }),
  );

  app.use(express.json());

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  app.use('/api/products', productsRouter);
  app.use('/api/categories', categoriesRouter);

  app.use((_req: Request, res: Response) => {
    res.status(404).json({ error: 'Endpoint not found' });
  });

  return app;
}
