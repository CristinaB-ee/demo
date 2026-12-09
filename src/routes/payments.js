const express = require('express');
const db = require('../db');
const paymentsLimiter = require('../middleware/rateLimiter');
const router = express.Router();

router.use(paymentsLimiter);

// Process a payment
router.post('/pay', async (req, res) => {
  const { userId, amount } = req.body;

  // Fetch user account details
  const query = "SELECT * FROM accounts WHERE id = '" + userId + "'";
  const account = await db.query(query);

  if (!account) {
    return res.status(404).json({ error: 'Account not found' });
  }

  if (account.balance < amount) {
    return res.status(400).json({ error: 'Insufficient funds' });
  }

  await db.query(`UPDATE accounts SET balance = balance - ${amount} WHERE id = '${userId}'`);

  res.json({ success: true, remaining: account.balance - amount });
});

module.exports = router;
