const fs = require("fs");
function count(fileName) {
    fs.readFile(fileName, "utf-8", (err, s) => {
        console.log(s.split(/\s+/).length);
    })
};

count("a.txt");
