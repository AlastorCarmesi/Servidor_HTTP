const http = require('http');

const PORT = 3000;

const server = http.createServer((req, res) => {
    // Configurar la cabecera HTTP con un estado 200 (OK) y tipo de contenido texto plano
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    
    // Enviar el mensaje de respuesta
    res.end('¡Hola desde mi servidor HTTP en Node.js!');
});

server.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});