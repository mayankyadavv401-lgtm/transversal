const express = require('express');
const path = require('path');
const mysql = require('mysql2/promise');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.sendStatus(200);
  next();
});

// MySQL connection pool
const pool = mysql.createPool({
  host: '127.0.0.1',
  port: 3306,
  user: 'root',
  password: 'BP3124mayank',  // MySQL root password
  database: 'dpdpa_compliance_assessment',
  socketPath: '/tmp/mysql.sock',  // macOS MySQL socket
  waitForConnections: true,
  connectionLimit: 10,
});

// Create table if not exists on startup
async function initDB() {
  const conn = await pool.getConnection();
  try {
    // Users table for signup
    await conn.query(`
      CREATE TABLE IF NOT EXISTS users (
        id            INT AUTO_INCREMENT PRIMARY KEY,
        full_name     VARCHAR(255)  NOT NULL,
        email         VARCHAR(255)  NOT NULL UNIQUE,
        company       VARCHAR(255),
        created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Demo requests table
    await conn.query(`
      CREATE TABLE IF NOT EXISTS demo_requests (
        id            INT AUTO_INCREMENT PRIMARY KEY,
        name          VARCHAR(255)  NOT NULL,
        email         VARCHAR(255)  NOT NULL,
        company       VARCHAR(255),
        industry      VARCHAR(100),
        company_size  VARCHAR(100),
        role          VARCHAR(100),
        message       TEXT,
        created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Assessments table
    await conn.query(`
      CREATE TABLE IF NOT EXISTS assessments (
        id            INT AUTO_INCREMENT PRIMARY KEY,
        full_name     VARCHAR(255)  NOT NULL,
        email         VARCHAR(255)  NOT NULL,
        company       VARCHAR(255)  NOT NULL,
        industry      VARCHAR(100),
        company_size  VARCHAR(100),
        role          VARCHAR(100),
        score         INT,
        high_risk     INT,
        partial       INT,
        compliant     INT,
        risk_level    VARCHAR(50),
        answers_json  TEXT,
        created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    console.log('✅ MySQL connected — all tables (assessments, users, demo_requests) ready');
  } finally {
    conn.release();
  }
}

initDB().catch(err => {
  console.error('❌ MySQL init error:', err.message);
});

// POST /api/assessment — save a completed assessment
app.post('/api/assessment', async (req, res) => {
  const { name, email, company, industry, size, role, score, high, partial, good, riskLevel, answers } = req.body;
  if (!name || !email || !company) {
    return res.status(400).json({ error: 'name, email and company are required' });
  }
  try {
    const [result] = await pool.query(
      `INSERT INTO assessments
         (full_name, email, company, industry, company_size, role, score, high_risk, partial, compliant, risk_level, answers_json)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [name, email, company, industry || null, size || null, role || null,
       score ?? null, high ?? null, partial ?? null, good ?? null, riskLevel || null,
       answers ? JSON.stringify(answers) : null]
    );
    res.json({ success: true, id: result.insertId });
  } catch (err) {
    console.error('DB insert error:', err.message);
    res.status(500).json({ error: 'Database error: ' + err.message });
  }
});

// GET /api/assessments — retrieve all saved assessments
app.get('/api/assessments', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT id, full_name, email, company, industry, company_size, role, score, high_risk, partial, compliant, risk_level, created_at FROM assessments ORDER BY created_at DESC'
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Serve static assets from Next.js public/shared folder
app.use('/shared', express.static(path.join(__dirname, 'Compliance/frontend/public/shared')));

// Serve static files from root
app.use(express.static(path.join(__dirname)));

// POST /api/login — simple login verification
app.post('/api/login', async (req, res) => {
  const { email, username } = req.body;
  if (!email && !username) {
    return res.status(400).json({ error: 'Email or username is required' });
  }
  try {
    // Check if user exists in the MySQL 'users' table
    const [rows] = await pool.query(
      'SELECT id, full_name, email FROM users WHERE email = ? OR full_name = ?',
      [email || null, username || null]
    );

    if (rows.length > 0) {
      res.json({ success: true, user: rows[0] });
    } else {
      res.status(401).json({ error: 'Invalid credentials or user not found' });
    }
  } catch (err) {
    res.status(500).json({ error: 'Database error: ' + err.message });
  }
});

// Fallback: serve index.html for any unmatched route
app.get('/{*path}', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Start the server
app.listen(PORT, () => {
  console.log(`Frontend server running at http://localhost:${PORT}`);
});