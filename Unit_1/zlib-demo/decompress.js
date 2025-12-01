const fs = require('fs')
const zlib = require('zlib')

const deCompressedData = fs.readFileSync('sample.txt.gz')

zlib.gunzip(deCompressedData,(err,decompressedData) => {
    if(err){
        console.log("Error Decompressing File", err)
        return;
    }
    fs.writeFileSync("sample.decompressed.txt",decompressedData.toString())
    console.log("File Decompressed Successfully")
})

