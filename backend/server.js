const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database connection
const dbConfig = {
  host: process.env.DB_HOST || 'sql7.freesqldatabase.com',
  user: process.env.DB_USER || 'sql780523',
  password: process.env.DB_PASSWORD || 'wcvpjli11|',
  database: process.env.DB_NAME || 'sql7805023'
};

// Create connection pool
const pool = mysql.createPool(dbConfig);

// Test database connection
pool.getConnection()
  .then(connection => {
    console.log('Connected to MySQL database');
    connection.release();
  })
  .catch(err => {
    console.error('Database connection failed:', err);
  });

// Routes

// GET all feedback
app.get('/api/feedback', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM feedback ORDER BY createdAt DESC');
    res.json(rows);
  } catch (error) {
    console.error('Error fetching feedback:', error);
    res.status(500).json({ error: 'Failed to fetch feedback' });
  }
});

// POST new feedback
app.post('/api/feedback', async (req, res) => {
  try {
    const { studentName, courseCode, comments, rating } = req.body;
    
    // Validation
    if (!studentName || !courseCode || !comments || !rating) {
      return res.status(400).json({ error: 'All fields are required' });
    }
    
    if (rating < 1 || rating > 5) {
      return res.status(400).json({ error: 'Rating must be between 1 and 5' });
    }

    const [result] = await pool.execute(
      'INSERT INTO feedback (studentName, courseCode, comments, rating) VALUES (?, ?, ?, ?)',
      [studentName, courseCode, comments, rating]
    );
    
    res.status(201).json({ 
      message: 'Feedback submitted successfully', 
      id: result.insertId 
    });
  } catch (error) {
    console.error('Error submitting feedback:', error);
    res.status(500).json({ error: 'Failed to submit feedback' });
  }
});

// DELETE feedback (Bonus feature)
app.delete('/api/feedback/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    const [result] = await pool.execute('DELETE FROM feedback WHERE id = ?', [id]);
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Feedback not found' });
    }
    
    res.json({ message: 'Feedback deleted successfully' });
  } catch (error) {
    console.error('Error deleting feedback:', error);
    res.status(500).json({ error: 'Failed to delete feedback' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
