import express from 'express';

const router = express.Router();

router.post('/', (req, res) => {
  // Handle donation
  res.send('Donation received!');
});

export default router;
