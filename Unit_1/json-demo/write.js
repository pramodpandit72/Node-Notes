const fs = require("fs");
const data = {
    name:"Amit",
    city:"Delhi",
    age:34
};

const jsonString = JSON.stringify(data,null,2);
fs.writeFile('data.json',jsonString,(err) => {
    if(err) {
        console.error("Error writing file", err);
        return;
    }
    console.log("data written to file")
});