require('dotenv').config({
  path: `.env.${process.env.NODE_ENV || 'development'}`
});

const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;
const DB_URL = process.env.DB_URL;
const SECRET_KEY = process.env.SECRET_KEY;

console.log(`Current environment: ${process.env.NODE_ENV || 'development'}`);
console.log(`PORT: ${PORT}`);
console.log(`DB_URL: ${DB_URL}`);
console.log(`SECRET_KEY: ${SECRET_KEY}`);

app.get('/', (req, res) => {
  res.json({
    message: `Environment: ${process.env.NODE_ENV || 'development'}`,
    port: PORT,
    dbUrl: DB_URL,
    secretKey: SECRET_KEY
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
