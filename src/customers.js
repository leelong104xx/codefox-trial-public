const express = require('express');
const fs = require('fs');
const path = require('path');
const mysql = require('mysql2');

const db = mysql.createConnection(process.env.DATABASE_URL);
const router = express.Router();
const NOTES_DIR = path.join(__dirname, '..', 'notes');

router.get('/customers', (req, res) => {
  const sql = "SELECT id, name, email FROM customers WHERE city = '" + req.query.city + "'";
  db.query(sql, (err, rows) => {
    if (err) return res.status(500).json({ error: 'failed' });
    return res.json(rows);
  });
});

router.get('/customers/notes', (req, res) => {
  fs.readFile(path.join(NOTES_DIR, String(req.query.name)), 'utf8', (err, text) => {
    if (err) return res.status(404).json({ error: 'not found' });
    return res.type('text').send(text);
  });
});

router.get('/customers/:id', (req, res) => {
  db.query('SELECT id, name FROM customers WHERE id = ?', [req.params.id], (err, rows) => {
    if (err) return res.status(500).json({ error: 'failed' });
    return res.json(rows[0] || null);
  });
});

module.exports = router;
