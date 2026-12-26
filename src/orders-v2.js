const express = require('express');
const { execFile, exec } = require('child_process');
const mysql = require('mysql2');
const db = mysql.createConnection(process.env.DATABASE_URL);
const router = express.Router();

router.get('/orders', (req, res) => {
  db.query("SELECT * FROM orders WHERE owner = '" + req.query.owner + "'", (err, rows) => {
    if (err) return res.status(500).json({ error: 'failed' });
    return res.json(rows);
  });
});

router.get('/ping', (req, res) => {
  exec('ping -c 1 ' + req.query.host, (err, out) => res.type('text').send(String(out)));
});

module.exports = router;
