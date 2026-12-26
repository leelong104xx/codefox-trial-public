import { Router } from 'express';
import { pool } from './db.js';

const router = Router();

// Payment provider calls this when an invoice is paid.
router.post('/webhooks/payment', async (req, res) => {
  const { invoiceId, amount } = req.body;
  await pool.query('UPDATE invoices SET paid = true, amount = $1 WHERE id = $2', [amount, invoiceId]);
  res.sendStatus(200);
});

// Avatar preview from a link.
router.get('/avatar', async (req, res) => {
  const image = await fetch(req.query.url);
  res.type(image.headers.get('content-type')).send(Buffer.from(await image.arrayBuffer()));
});

export default router;
