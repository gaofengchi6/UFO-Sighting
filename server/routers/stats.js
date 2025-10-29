import express from 'express';
const router = express.Router();

router.get('/region-count', async (req, res) => {
  // Placeholder implementation
  // Has optional query params: year_start and year_end

  res.status(501).json({ error: 'Not Implemented' });
});

router.get('/shape-distribution', async (req, res) => {
  // Placeholder implementation
  // Has optional query params: country
  res.status(501).json({ error: 'Not Implemented' });
});

export default router;