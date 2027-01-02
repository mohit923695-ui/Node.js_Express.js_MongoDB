const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) =>{
  console.log(req.url , req.method , ); //log the request url, method and headers

  if(req.url === '/'){
    res.setHeader('Content-Type', 'text/html'); 
  res.write('<html>');
  res.write('<head><title>My First Page</title></head>');
  res.write('<body><h1>Enter Your Details</h1></body>');
  res.write('</html>');
  res.write('<form action="/submit-data" method="POST">');
  res.write('<input type="text" name="username" placeholder="Enter your username "<br>');
  res.write('<label for="username">Male</label>');
  res.write('<input type="radio" id = "male" name="gender" value="male">');

  res.write('<label for="female">Female</label>');
  res.write('<input type="radio" id="female" name="gender" value="female">');

  res.write('<label for="other">Other</label>');
  res.write('<input type="radio" id="other" name="gender" value="other">');

  res.write('<br><button type="submit">Submit</button>');
  res.write('</form>'); 

  return res.end(); 
  }else if(req.url.toLocaleLowerCase() === '/submit-data' && req.method === 'POST'){

    const body = [];
    req.on('data', (chunk) => {
      console.log(chunk);
      body.push(chunk); //add the chunk to the body array
    });
    req.on('end', () => {
      const parsedBody = Buffer.concat(body).toString();
      console.log(parsedBody);
    });

    fs.writeFileSync('user.txt', 'mohit');
    res.statusCode = 302; //redirect status code
    res.setHeader('Location', '/thank-you'); //redirect to thank you page 
  }

  
  res.setHeader('Content-Type', 'text/html'); 
  res.write('<html>');
  res.write('<body><h1>Thank you for your submission!</h1></body>');
  res.write('</html>');
  res.end(); //end the response and send it to the client
});

const PORT = 3000;                              //port 3000 is used to listen for incoming requests
server.listen(PORT, () => {
  console.log(`Server is running on address http://localhost:${PORT}`);
});      