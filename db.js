const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'laundry_db',
  password: 'Yosikuliah123',
  port: 5432,
});

module.exports = pool;