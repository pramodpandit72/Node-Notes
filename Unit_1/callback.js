// var fs = require("fs");
// console.log("Program Started");

// var data = fs.readFileSync("Example.txt");
// console.log(data.toString());

// console.log("Program Ended");


// var fs = require("fs");
// console.log("Program Started");

// fs.readFile("Example.txt", function(err, data){
//     if(err){
//         return console.log(err);
//     }
//     console.log(data.toString());
// })

// console.log("Program Ended");


// var fs = require("fs")
// var file = "Example.txt";

// fs.exists(file, function(exists) {
//     if(exists) {
//         fs.stat(file, function(err, stat) {
//             if(err) {throw err;}
//             if(stat.isFile()) {
//                 fs.readFile(file, "utf8", function(err, data) {
//                     if(err) {throw err;}
//                     console.log(data);
//                 });
//             }
//         });
//     }
// });



// //Refactored Callback Example
// var fs = require('fs');
// var file = 'Example.txt';

// function ReadFile(err, data) {
//     if(err) {throw err;}
//     console.log(data);
// }

// function status(err, stats) {
//     if(err) throw err;
//     if(stats.isFile()) {
//         fs.readFile(file, "utf8", ReadFile);
//     }
// }

// function fileExists(exists) {
//     if (exists)
//         fs.stat(file, status);
// }
// fs.exists(file, fileExists);

