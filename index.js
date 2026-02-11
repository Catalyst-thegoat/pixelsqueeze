const express = require('express');
const path = require('path');
const app = express();
const PORT = 3006;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', venture: 'image-compressor', uptime: process.uptime() });
});

app.listen(PORT, () => {
    console.log(`🗜️ PixelSqueeze running on http://localhost:${PORT}`);
});
