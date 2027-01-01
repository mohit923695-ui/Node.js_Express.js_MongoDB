const http = require('http');

const server = http.createServer((req, res) =>{
  console.log(req.url , req.method , req.headers); //log the request url, method and headers

  if(req.url === '/'){
    res.setHeader('Content-Type', 'text/html'); 
  res.write('<html>');
  res.write('<head><title>My First Page</title></head>');
  res.write('<body><h1>Hello from my first server!</h1></body>');
  res.write('</html>');
  return res.end(); 
  }else if(req.url === '/about'){
    res.setHeader('Content-Type', 'text/html'); 
  res.write('<html>');
  res.write('<body><h1>About Page content , details</h1></body>');
  res.write('</html>');
  return res.end(); 
  }
  res.setHeader('Content-Type', 'text/html'); 
  res.write('<html>');
  res.write('<head><title>My First Page</title></head>');
  res.write('<body><h1>Hello from my first server!</h1></body>');
  res.write('</html>');
  res.end(); //end the response and send it to the client
});

const PORT = 3000;                              //port 3000 is used to listen for incoming requests
server.listen(PORT, () => {
  console.log(`Server is running on address http://localhost:${PORT}`);
});      