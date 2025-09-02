const express = require('express')
const mysql = require('mysql2/promise')
require('dotenv').config()

const app = express()

const port = 3000

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

app.get('/', async (req, res) => {
  try {
    const [rows, fields] = await pool.query('SELECT * FROM test');
    res.json(rows);
  } catch (error) {
    console.error('Database query error:', error);
    res.status(500).send('Internal Server Error');
  }
});


app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`)
})
