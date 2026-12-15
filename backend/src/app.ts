import cors from 'cors';
import express, { Request, Response } from 'express';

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

  return app;
}

