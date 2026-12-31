console.log("Hello, World!");

const fs = require('fs');
fs.writeFile('output.txt', 'This is a test file.', (err) => {
    if (err) throw err;
    else console.log('File has been saved!');
});