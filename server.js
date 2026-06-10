const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Serve static files (just index.html for this project)
app.use(express.static(__dirname));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
