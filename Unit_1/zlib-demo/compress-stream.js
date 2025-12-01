const fs = require('fs');
const zlib = require('zlib')

const gzip = zlib.createGzip();

const input = fs.createReadStream('sample.txt')

const output = fs.createWriteStream('compressedStream.txt.gz')

input.pipe(gzip).pipe(output)
console.log("Stream based Compression Started");