// const express = require('express');
// const app = express();
// const port = 3000;

// app.get('/', (req, res) => {
//     res.send("Hello IIIT Surat!");
// });

// app.listen( port, () => {
//     console.log("server is live!");
// });

const http = require('http');
const server = http.createServer((req, res) =>{
    res.writeHead( 200, { 'content-type' : 'text/html'});
    res.end('Hello World from IIIT Surat!');
});

const port = 8000;

server.listen( port, () => {
    console.log("The server is running at port 8000!");
});