import { Router, Request, Response } from 'express';
import { getCategories } from '../services/productService';

export const categoriesRouter = Router();

categoriesRouter.get('/', (_req: Request, res: Response) => {
  const categories = getCategories();
  res.json({ categories });
});
