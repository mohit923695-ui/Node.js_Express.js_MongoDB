const http = require('http');
const requestHandler = require('./04_Module');

const server = http.createServer(requestHandler);


const PORT = 3000;                              //port 3000 is used to listen for incoming requests
server.listen(PORT, () => {
  console.log(`Server is running on address http://localhost:${PORT}`);
});      