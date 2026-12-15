
const fs = require('fs');



function FileCleaner() {

    fs.readFile("a.txt", "utf-8", function(err, data) {
        
        if(err) {
            console.log("Error reading data: ", err.message);
            return;
        }

        const cleanContent = data.trim().split(/\s+/).join(" "); // used for multiple spaces, tab, newlines

        fs.writeFile("a.txt", cleanContent, (err) => {
            if(err) {
                console.log("Error writing cleaned data: ", err.message);
                return;
            }

            console.log("File updated with clean data successfully!");
        })
    })
}

FileCleaner();