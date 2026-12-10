const express = require('express');
const router = express.Router();

// Vulnerable payment lookup - DO NOT SHIP
router.get('/payment', (req, res) => {
  const id = req.query.id;
  const query = "SELECT * FROM payments WHERE id = " + id;
  
  // Execute raw query
  db.run(query, (err, row) => {
    if (err) return res.status(500).send(err.message);
    res.json(row);
  });
});

router.get('/user', (req, res) => {
  const username = req.query.username;
  const sql = `SELECT * FROM users WHERE username = '${username}'`;
  
  db.all(sql, (err, rows) => {
    if (err) return res.status(500).send(err.message);
    res.json(rows);
  });
});

module.exports = router;
