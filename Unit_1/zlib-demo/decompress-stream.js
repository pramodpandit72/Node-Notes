const fs = require('fs')
const zlib = require('zlib')

const gunzip = zlib.createGunzip()

const input = fs.createReadStream('compressedStream.txt.gz')

const output = fs.createWriteStream('decompressedStream.txt')

input.pipe(gunzip).pipe(output)
console.log("Stream based Decompression Started")