const express = require('express');
const path = require('path');
require('dotenv').config();

const app = express();

app.use(express.static(path.join(__dirname, '..', 'build')));

const CACHE_DURATION = 7 * 24 * 60 * 60 * 1000; // 7 days
app.use(
  express.static('public', {
    maxAge: CACHE_DURATION, // Cache duration, adjust as needed
    immutable: true, // If the assets don't change, setting immutable is beneficial
  }),
);

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'build', 'index.html'));
});

const { PORT = 80 } = process.env;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
