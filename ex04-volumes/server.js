const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = 3000;
const DATA_DIR = '/data';
const FILE_PATH = path.join(DATA_DIR, 'output.txt');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
    console.log(`Directory ${DATA_DIR} does not exist. It should be mounted as a volume.`);
}

app.get('/', (req, res) => {
    // Read the file content
    if (fs.existsSync(FILE_PATH)) {
        const content = fs.readFileSync(FILE_PATH, 'utf8');
        res.send(`<h1>File Content:</h1><pre>${content}</pre>`);
    } else {
        res.send('File not found. Wait a few seconds or check volume mount.');
    }
});

// Write timestamp every 5 seconds
setInterval(() => {
    const timestamp = new Date().toISOString();
    const log = `Log entry: ${timestamp}\n`;

    try {
        fs.appendFileSync(FILE_PATH, log);
        console.log('Appended to file:', log.trim());
    } catch (err) {
        console.error('Error writing to file. Is the volume mounted?', err.message);
    }
}, 5000);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
