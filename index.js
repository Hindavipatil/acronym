const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());

const db = mysql.createConnection({
  host: 'sql12.freesqldatabase.com',
  user: 'sql12793241',
  password: 'mi3LXGFekU', 
  database: 'sql12793241' 
});

app.get('/random', (req, res) => {
  db.query('SELECT * FROM Fullform ORDER BY RAND() LIMIT 1', (err, result) => {
    if (err) return res.send(err);
    res.send(result[0]);
  });
});

app.listen(3001, () => {
  console.log('Server running on port 3001');
});
