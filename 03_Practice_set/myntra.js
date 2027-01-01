const http = require('http');

const server = http.createServer((req, res) => {
  console.log(req.url, req.method);

  if (req.url === '/home') {
    res.write('Welcome to Myntra!');
    return res.end();
  
  }else if (req.url === '/Men') {
    res.write('Welcome to Myntra Men Page!');
    return res.end();
  }else if (req.url === '/Women') {
    res.write('Welcome to Myntra Women Page!');
    return res.end();
  }else if (req.url === '/Kids') {
    res.write('Welcome to Myntra Kids Page!');
    return res.end();
  }else if (req.url === '/Sale') {
    res.write('Welcome to Myntra Sale Page!');
    return res.end();
  }else if (req.url === '/Cart') {
    res.write('Welcome to Myntra Cart');
    return res.end();
  }
  res.write(`<!DOCTYPE html>
<html lang="en">
<head>
  <title>Myntra</title>
</head>
<body>
  <nav>
    <ul>
      <li><a href="Home">Home</a></li>
      <li><a href="Men">Men</a></li>
      <li><a href="Women">Women</a></li>
      <li><a href="Kids">Kids</a></li>
      <li><a href="Sale">Sale</a></li>
      <li><a href="Cart">Cart</a></li>
    </ul>
  </nav>
</body>
</html>`);

  res.end();

});

server.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});