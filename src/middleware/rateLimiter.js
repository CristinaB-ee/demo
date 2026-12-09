const rateLimit = require('express-rate-limit');
const RedisStore = require('rate-limit-ioredis');
const Redis = require('ioredis');

const client = new Redis(process.env.REDIS_URL);

const paymentsLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: process.env.RATE_LIMIT_RPM || 100,
  standardHeaders: true,
  legacyHeaders: false,
  store: new RedisStore({ client }),
  skip: (req) => req.headers['x-internal-token'] === process.env.INTERNAL_TOKEN,
  handler: (req, res) => {
    res.status(429).json({
      error: 'Too many requests',
      retryAfter: res.getHeader('Retry-After')
    });
  }
});

module.exports = paymentsLimiter;
