const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {

    if (req.url === '/') {

        fs.readFile(
            path.join(__dirname, 'public', 'index.html'),
            (err, data) => {

                if (err) {
                    res.writeHead(500);
                    return res.end('Server Error');
                }

                res.writeHead(200, {
                    'Content-Type': 'text/html'
                });

                res.end(data);
            }
        );

    } else if (req.url === '/style.css') {

        fs.readFile(
            path.join(__dirname, 'public', 'style.css'),
            (err, data) => {

                if (err) {
                    res.writeHead(500);
                    return res.end('Server Error');
                }

                res.writeHead(200, {
                    'Content-Type': 'text/css'
                });

                res.end(data);
            }
        );

    } else if (req.url === '/api/hello') {

        res.writeHead(200, {
            'Content-Type': 'application/json'
        });

        res.end(JSON.stringify({
            message: 'Hello from Node.js Backend!'
        }));

    } else {

        res.writeHead(404);
        res.end('Page Not Found');

    }

});

server.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});