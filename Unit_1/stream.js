const fs = require("fs");
const readStream = fs.createReadStream('bigfile.txt','utf8');

readStream.on('data',(chunk) => {
    console.log("Received a chunk", chunk);
});

readStream.on('end',() => {
    console.log('Finished Reading File');
})

readStream.on('error',(err) => {
    console.log('Error: ',err);
})