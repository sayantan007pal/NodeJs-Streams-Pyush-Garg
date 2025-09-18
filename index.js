const express = require('express');
const fs = require('fs');
const status = require('express-status-monitor');

const app = express();
const PORT = 5001;

app.use(status());

app.get("/", (req, res) => {
    fs.readFile("./sample_100mb.txt", (err, data) => {
        res.end(data);
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

// To run the server, use the command: npm run dev
// Then, open your browser and navigate to http://localhost:5001
// To view the status monitor, navigate to http://localhost:5001/status