const http = require('http');

const server = http.createServer((req, res) => {
    // Set status code (200 OK) and custom + standard headers
    res.writeHead(200, {
        'Content-Type': 'text/plain',
        'X-Custom-Header': 'NodeJS-Lab-Exp3'
    });

    // Respond with "Hello World"
    res.end('Hello World');
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/`);
});
