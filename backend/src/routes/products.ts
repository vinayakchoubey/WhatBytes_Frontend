import { Router, Request, Response } from 'express';
import { getFilteredProducts, getProductById } from '../services/productService';

export const productsRouter = Router();

function parseOptionalNumber(value: unknown): number | undefined {
  if (typeof value !== 'string' || value.trim() === '') {
    return undefined;
  }
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
}

productsRouter.get('/', (req: Request, res: Response) => {
  const { search, category, brand, minPrice, maxPrice } = req.query;

  const result = getFilteredProducts({
    search: typeof search === 'string' ? search : undefined,
    category: typeof category === 'string' ? category : undefined,
    brand: typeof brand === 'string' ? brand : undefined,
    minPrice: parseOptionalNumber(minPrice),
    maxPrice: parseOptionalNumber(maxPrice),
  });

  res.json(result);
});

productsRouter.get('/:id', (req: Request, res: Response) => {
  const productId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const product = getProductById(productId);

  if (!product) {
    res.status(404).json({ error: 'Product not found' });
    return;
  }

  res.json(product);
});
