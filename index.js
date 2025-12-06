// server.js (or your main file)
const express = require('express');
const cors = require('cors');

const mangahereProvider = require('./providers/mangahere');
const mangaberriProvider = require('./providers/mangaberri');
const mangapillProvider = require('./providers/mangapill');
const mangareadProvider = require('./providers/mangaread');
const mangafreakProvider = require('./providers/mangafreak');
const readmangaProvider = require('./providers/readmanga');
const mangasailProvider = require('./providers/mangasail');
const mangabuddyProvider = require('./providers/mangabuddy');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'Manga Scraper API',
    version: '1.0.0',
    providers: {
      mangahere: { base: '/manga/mangahere' },
      mangaberri: { base: '/manga/mangaberri' },
      mangapill: { base: '/manga/mangapill' },
      mangaread: { base: '/manga/mangaread' },
      mangafreak: { base: '/manga/mangafreak' },
      readmanga: { base: '/manga/readmanga' },
      sailmg: { base: '/manga/sailmg' },
      mangabuddy: { base: '/manga/mangabuddy' }
    }
  });
});


// mount providers
app.use('/manga/mangahere', mangahereProvider);
app.use('/manga/mangaberri', mangaberriProvider);
app.use('/manga/mangapill', mangapillProvider);
app.use('/manga/mangaread', mangareadProvider);
app.use('/manga/mangafreak', mangafreakProvider);
app.use('/manga/readmanga', readmangaProvider);
app.use('/manga/sailmg', mangasailProvider);
app.use('/manga/mangabuddy', mangabuddyProvider);

app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    providers: [
      'mangahere',
      'mangaberri',
      'mangapill',
      'mangaread',
      'mangafreak',
      'readmanga',
      'sailmg',
      'mangabuddy'
    ]
  });
});

app.use((req, res) => {
  res.status(404).json({
    error: 'Not Found',
    message: `Route ${req.method} ${req.path} not found`
  });
});

app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({
    error: 'Internal Server Error',
    message: err.message
  });
});

process.on('unhandledRejection', (error) => {
  console.error('Unhandled rejection:', error);
});

app.listen(PORT, () => {
  console.log(`🚀 Manga Scraper API running on http://localhost:${PORT}`);
  console.log('Providers:');
  console.log('  - MangaHere');
  console.log('  - MangaBerri');
  console.log('  - Mangapill');
  console.log('  - MangaRead');
  console.log('  - MangaFreak');
  console.log('  - ReadManga');
  console.log('  - SailMG (with AniList integration)');
    console.log('  - Mangabuddy');

});

module.exports = app;