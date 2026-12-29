const express = require('express');
const morgan = require('morgan');
const app = express();

app.use(morgan('dev'));

app.get('/', (req, res) => {
  res.send('hola usuario!');
});

app.get('/:q', (req, res) => {
  const q = req.params.q;
  res.send(`hola ${q}!`);
});

app.listen(5000, () => {
  console.log('server listening at'); // eslint-disable-line no-console
  console.log('http://localhost:5000'); // eslint-disable-line no-console
});