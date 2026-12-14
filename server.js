// ADEGRAM RADIO - FINAL VERSION
// by Adegram Studio - CEO Abdulrazaq
const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static('public'));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log('ADEGRAM RADIO FINAL running on port ' + PORT);
});
