const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');

const app = express();
const PORT = 9500;

app.use(cors());
app.use(express.json());

const pool = mysql.createPool({
  host: '127.0.0.1',
  port: 3306,
  user: 'admin',
  password: 'Qwer1234!',
  database: 'moaman_ad',
  waitForConnections: true,
  connectionLimit: 10,
  charset: 'utf8mb4',
});

// POST /api/moaman-ad - 상담 신청 저장
app.post('/api/moaman-ad', async (req, res) => {
  try {
    const { project, name, phone, interest, source, privacyAgreed, marketingAgreed } = req.body;

    if (!name || !phone) {
      return res.status(400).json({ error: '이름과 연락처는 필수입니다.' });
    }

    const [result] = await pool.execute(
      'INSERT INTO `moaman-ad` (project, name, phone, interest, source, privacy_agreed, marketing_agreed) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [
        project || null,
        name,
        phone,
        interest || null,
        source || null,
        privacyAgreed ? 1 : 0,
        marketingAgreed ? 1 : 0,
      ]
    );

    res.status(201).json({ success: true, id: result.insertId });
  } catch (err) {
    console.error('Insert error:', err);
    res.status(500).json({ error: '서버 오류가 발생했습니다.' });
  }
});

// GET /api/moaman-ad - 상담 신청 목록 조회
app.get('/api/moaman-ad', async (req, res) => {
  try {
    const { project } = req.query;
    let query = 'SELECT * FROM `moaman-ad` ORDER BY created_at DESC';
    let params = [];

    if (project) {
      query = 'SELECT * FROM `moaman-ad` WHERE project = ? ORDER BY created_at DESC';
      params = [project];
    }

    const [rows] = await pool.execute(query, params);
    res.json(rows);
  } catch (err) {
    console.error('Select error:', err);
    res.status(500).json({ error: '서버 오류가 발생했습니다.' });
  }
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`moaman-ad API server running on port ${PORT}`);
});
