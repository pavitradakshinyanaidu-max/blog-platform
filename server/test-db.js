const { Pool } = require('pg');
require('dotenv').config();

(async () => {
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false }
  });

  try {
    const result = await pool.query('SELECT NOW()');
    console.log('✅ Connected successfully! Server time:', result.rows[0].now);
    await pool.end();
  } catch (err) {
    console.error('❌ Connection error:', err.message);
    process.exit(1);
  }
})();
