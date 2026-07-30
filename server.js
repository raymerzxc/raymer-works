const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;

app.use(express.static('public'));
app.use('/music', express.static('music')); // serve audio files

// API: list available tracks
app.get('/api/tracks', (req, res) => {
  fs.readdir(path.join(__dirname, 'music'), (err, files) => {
    if (err) return res.status(500).json({ error: 'Could not read music folder' });
    const tracks = files
      .filter(f => f.endsWith('.mp3'))
      .map(f => ({ title: f.replace('.mp3', ''), src: `/music/${f}` }));
    res.json(tracks);
  });
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));