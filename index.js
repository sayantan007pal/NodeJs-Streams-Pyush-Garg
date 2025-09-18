const express = require('express');
const fs = require('fs');
const zlib = require('zlib');
const status = require('express-status-monitor');

const app = express();
const PORT = 5001;

app.use(status());

//Stream read (sample_100mb.txt) -> gzip compress -> write to file (sample_100mb.zip)

fs.createReadStream("./sample_100mb.txt").pipe(
    zlib.createGzip()).pipe(fs.createWriteStream("sample_100mb.zip")
);

app.get("/", (req, res) => {
    const stream = fs.createReadStream("./sample_100mb.txt");
    stream.on("data", (chunk) => {
        res.write(chunk);
    });
    stream.on("end", () => {
        res.end();
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

// To run the server, use the command: npm run dev
// Then, open your browser and navigate to http://localhost:5001
// To view the status monitor, navigate to http://localhost:5001/status