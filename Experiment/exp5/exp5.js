const http = require('http');

const server = http.createServer((req, res) => {
    res.setHeader('Content-Type', 'application/json');

    if (req.url === '/items') {
        switch (req.method) {
            case 'GET':
                res.writeHead(200);
                res.end(JSON.stringify({ message: 'GET request: Fetching all items' }));
                break;

            case 'POST':
                res.writeHead(201);
                res.end(JSON.stringify({ message: 'POST request: Item created' }));
                break;

            case 'PUT':
                res.writeHead(200);
                res.end(JSON.stringify({ message: 'PUT request: Item updated' }));
                break;

            case 'DELETE':
                res.writeHead(200);
                res.end(JSON.stringify({ message: 'DELETE request: Item deleted' }));
                break;

            default:
                res.writeHead(405);
                res.end(JSON.stringify({ error: 'Method Not Allowed' }));
        }
    } else {
        res.writeHead(404);
        res.end(JSON.stringify({ error: 'Route not found' }));
    }
});

server.listen(3000, () => {
    console.log('Server listening on http://localhost:3000');
});
