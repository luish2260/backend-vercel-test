const express = require('express');
const morgan = require('morgan');
const app = express();
const port = process.env.PORT || 5000;

app.use(morgan('dev'));

app.get('/', (req, res) => {
  const htmlResponse = `
    <html>
      <head>
        <title>Hola usuario!</title>
      </head>
      <body>            
        <h1>Hola usuario!</h1>
      </body>
    </html>
  `;
  res.send(htmlResponse);
  //res.send('hola usuario!');
});

app.listen(port, () => {
  console.log(`server listening at http://localhost:${port}`); // eslint-disable-line no-console
});

/* app.get('/:q', (req, res) => {
    const q = req.params.q;
    res.send(`hola ${q}!`);
  }); */