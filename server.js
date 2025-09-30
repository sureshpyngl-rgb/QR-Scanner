// server.js
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static frontend files
app.use(express.static(path.join(__dirname, 'public')));

// Serve PDFs
app.get('/pdf/:filename', (req, res) => {
  const fileName = req.params.filename;
  const filePath = path.join(__dirname, 'pdfs', fileName);
  res.sendFile(filePath);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
