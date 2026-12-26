import express from 'express';
import pg from 'pg';
import { requireUser } from './auth.js';

export const db = new pg.Pool();
export const app = express();
app.use(express.json());
app.use(requireUser);

app.get('/me', (req, res) => res.json({ id: req.user.id, name: req.user.name }));

app.listen(3000);
