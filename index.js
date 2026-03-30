const express = require('express');
const cors = require('cors');
const pool = require('./db');

const app = express();
app.use(cors());
app.use(express.json());

/* ⬇️ SEMUA ROUTE DITARUH DI SINI ⬇️ */

// GET all
app.get('/customers', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM customers');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json(err.message);
  }
});

// GET by ID
app.get('/customers/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      'SELECT * FROM customers WHERE id = $1',
      [id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json(err.message);
  }
});

// POST
app.post('/customers', async (req, res) => {
  try {
    const { name, phone, email } = req.body;
    await pool.query(
      'INSERT INTO customers (name, phone, email) VALUES ($1, $2, $3)',
      [name, phone, email]
    );
    res.json({ message: 'Customer berhasil ditambahkan' });
  } catch (err) {
    res.status(500).json(err.message);
  }
});

// PUT
app.put('/customers/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, phone, email } = req.body;
    await pool.query(
      'UPDATE customers SET name=$1, phone=$2, email=$3 WHERE id=$4',
      [name, phone, email, id]
    );
    res.json({ message: 'Customer berhasil diupdate' });
  } catch (err) {
    res.status(500).json(err.message);
  }
});

// DELETE
app.delete('/customers/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query('DELETE FROM customers WHERE id = $1', [id]);
    res.json({ message: 'Customer berhasil dihapus' });
  } catch (err) {
    res.status(500).json(err.message);
  }
});

app.listen(5000, () => {
  console.log('Server running on http://localhost:5000');
});