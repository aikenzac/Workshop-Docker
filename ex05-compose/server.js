const express = require('express');
const Redis = require('ioredis');
const app = express();
const PORT = 3000;

// Connect to Redis at hostname "redis" (service name in docker-compose)
const redis = new Redis({
    host: 'redis',
    port: 6379,
});

app.get('/', async (req, res) => {
    try {
        const visits = await redis.incr('visits');
        res.send(`<h1>Hello from Compose!</h1><p>Number of visits: ${visits}</p>`);
    } catch (err) {
        res.status(500).send(`Error connecting to Redis: ${err.message}`);
    }
});

app.get('/health', (req, res) => {
    res.json({ status: 'OK' });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
