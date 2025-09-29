const http = require("http");

const server = http.createServer((req, res) => {
    console.log('Request received');
    res.end("La conexion se exito")
})

server.listen(3000, () => {
    console.log('Server listening on port 3000');
})