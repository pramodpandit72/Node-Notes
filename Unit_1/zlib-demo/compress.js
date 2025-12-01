const fs = require('fs')
const zlib = require('zlib')

const fileContent = fs.readFileSync('sample.txt','utf8');

zlib.gzip(fileContent,(err,CompressedData) => {
    if(err){
        console.error('Error Compressing File',err)
        return;
    }

    fs.writeFileSync('sample.txt.gz',CompressedData);
    console.log("File Compressed Successfully")
})