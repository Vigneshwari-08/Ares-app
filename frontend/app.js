const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;
const URL = process.env.BACKEND_URL || 'http://localhost:8000/api';

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

const fetch = (...args) =>
  import('node-fetch').then(({ default: fetch }) => fetch(...args));

app.get('/', async (req, res) => {
  try {
    const response = await fetch(URL);
    const data = await response.json();

    res.render('index', { names: data.names });
  } catch (error) {
    console.error(error);
    res.status(500).send('Internal Server Error');
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
