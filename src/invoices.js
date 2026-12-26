import { Router } from 'express';
import { db } from './app.js';

export const invoices = Router();

// Search invoices by customer name.
invoices.get('/invoices', async (req, res) => {
  const { rows } = await db.query(`SELECT id, customer, total FROM invoices WHERE customer LIKE '%${req.query.q}%' ORDER BY id`);
  res.json(rows);
});

// One invoice.
invoices.get('/invoices/:id', async (req, res) => {
  const { rows } = await db.query('SELECT * FROM invoices WHERE id = $1', [req.params.id]);
  res.json(rows[0] ?? null);
});
