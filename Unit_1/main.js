const { error } = require("console");
const fs = require("fs");
console.log("Pragram Started")

// fs.writeFileSync("Dummy2.txt", "Example of fs Module");
// fs.writeFile("Dummy3.txt", "Working with fs module", () => {
// })
// fs.readFile("Dummy3.txt",(error, data) => {
//     console.log(error,data.toString())
// })

console.log("Program End")


// fs.appendFile("Dummy3.txt", "Done with fs module", (err, data) => {
//     console.log(data)
// })

fs.appendFile("Dummy.txt", "Done with fs module", (err) => {
    if(err) {
        console.error("Error Writing File", err);
    }else{
        console.log("Data appended successfully");
    }
})