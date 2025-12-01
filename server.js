const http = require('http');
const fs = require('fs');
const path = require('path');
const apiRoutes = require('./routes/api');
const webRoutes = require('./routes/web');

const server = http.createServer((req, res)=> {
    if (req.url.startsWith('/api')){
        apiRoutes(req, res);
    } else {
        webRoutes(req, res)
    }
})

const PORT = process.env.PORT || 3000;

server.listen(PORT, ()=> {
  console.log(`Server is running on http://localhost:${PORT}`);
})