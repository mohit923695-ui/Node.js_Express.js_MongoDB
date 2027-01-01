const http = require('http');

const server = http.createServer((req, res) =>{
  console.log(req);
  process.exit(0); //exit the loop and terminate the server
});

const PORT = 3000;                              //port 3000 is used to listen for incoming requests
server.listen(PORT, () => {
  console.log(`Server is running on address http://localhost:${PORT}`);
});      