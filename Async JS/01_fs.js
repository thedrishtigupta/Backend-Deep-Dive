
const fs = require("fs"); //Filesystem module

fs.readFile("a.txt", "utf-8", function(err, data) {
    if(err) console.log("Can't read file");
    else console.log(data); // 3rd
});

console.log("Hi there!"); // 1st

let a = 0;
for(let i = 0; i < 1000000000; i++) a = a+1; // delay between 1 & 2

console.log("Hi, there 2!"); // 2nd
