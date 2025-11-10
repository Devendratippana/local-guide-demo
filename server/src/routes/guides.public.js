import { Router } from 'express';
import Guide from '../models/Guide.js';

const router = Router();

// GET /api/guides?city=Jaipur&lang=English&page=1&limit=12&sort=rating-desc
router.get('/', async (req, res) => {
  const { city, lang, page = 1, limit = 12, sort = 'rating-desc' } = req.query;
  const q = { isActive: true };
  if (city) q.city = new RegExp(`^${city}$`, 'i');
  if (lang) q.languages = lang;

  const sortMap = {
    'rating-desc': { rating: -1 },
    'price-asc': { pricePerDay: 1 },
    'price-desc': { pricePerDay: -1 },
    'rating-asc': { rating: 1 }
  };

  const skip = (Number(page) - 1) * Number(limit);
  const [items, total] = await Promise.all([
    Guide.find(q).sort(sortMap[sort] || { rating: -1 }).skip(skip).limit(Number(limit)).lean(),
    Guide.countDocuments(q)
  ]);

  res.json({ items, total, page: Number(page), pages: Math.ceil(total / Number(limit)) });
});

export default router;
