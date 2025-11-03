const db = require('./db'); // assuming you saved the above as db.js

app.get('/api/test-db', (req, res) => {
  db.query('SELECT 1', (err, results) => {
    if (err) return res.status(500).send('DB error: ' + err.message);
    res.send('DB connected successfully');
  });
});
