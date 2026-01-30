const express = require('express');
const { Pool } = require('pg');
const app = express();
const PORT = 3000;

// Env variables are CRITICAL here
const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: 5432,
});

app.get('/', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM users');
        res.json({
            message: "Connected to Postgres!",
            users: result.rows
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Database connection failed", details: err.message });
    }
});

app.get('/health', (req, res) => {
    res.json({ status: 'OK' });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
