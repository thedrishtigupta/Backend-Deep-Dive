
const fs = require('fs');


function write(data) {
    fs.writeFile("a.txt", data, () => {
        console.log("Wrote data successfully!");
    })
};

write("Hi, I am using fs module to write data :)");

fs.readFile("a.txt", "utf-8", function (err, data) {
    if(err) console.log("Couldn't read file!");
    else console.log(data);
})
