const fs = require('fs');

const requestHandler = (req, res) => {

  console.log(req.url, req.method ); //log the request url, method and headers

  if(req.url === '/'){
    res.setHeader('Content-Type', 'text/html'); 
  res.write('<html>');
  res.write('<head><title>My First Page</title></head>');
  res.write('<body><h1>Enter Your Details</h1>');
  res.write('<form action="/submit-data" method="POST">');
  res.write('<input type="text" name="username" placeholder="Enter your username"><br>');
  res.write('<label for="male">Male</label>');
  res.write('<input type="radio" id = "male" name="gender" value="male">');

  res.write('<label for="female">Female</label>');
  res.write('<input type="radio" id="female" name="gender" value="female">');

  res.write('<label for="other">Other</label>');
  res.write('<input type="radio" id="other" name="gender" value="other">');

  res.write('<br><button type="submit">Submit</button>');
  res.write('</form>'); 
  res.write('</body></html>');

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
      const Params = new URLSearchParams(parsedBody);
      // const bodyobject = {};
      // for(const[key  , val] of Params.entries()){
      //   bodyobject[key] = val
      // }
      const bodyobject = Object.fromEntries(Params); 
      console.log(bodyobject);
      fs.writeFileSync('user.txt', JSON.stringify(bodyobject));
    });

    res.statusCode = 302; //redirect status code
    res.setHeader('Location', '/thank-you'); //redirect to thank you page 
    res.end();
    return;
  } else if (req.url === '/thank-you') {
    res.setHeader('Content-Type', 'text/html');
    res.end('<html><body><h1>Thank you for your submission!</h1></body></html>');
    return;
  }

  
  res.setHeader('Content-Type', 'text/html'); 
  res.write('<html>');
  res.write('<body><h1>Thank you for your submission!</h1></body>');
  res.write('</html>');
  res.end(); //end the response and send it to the client
};


module.exports = requestHandler;

