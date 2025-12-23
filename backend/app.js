const express = require('express');
const { Pool } = require('pg');

const app = express();

const pool = new Pool({
  host: process.env.DB_HOST,
  user: process.env.POSTGRES_USER,
  password: process.env.POSTGRES_PASSWORD,
  database: process.env.POSTGRES_DB,
  port: 5432
});

app.get('/', async (req, res) => {
  const result = await pool.query('SELECT NOW()');
  res.json({
    status: 'OK',
    message: '3-Tier App running successfully 🚀',
    time: result.rows[0]
  });
});

app.listen(3000, () => {
  console.log('Backend running on port 3000');
});

