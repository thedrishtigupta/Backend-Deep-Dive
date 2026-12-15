
const express = require("express");
const app = express();

let requestCount = {};
setInterval(() => {
    requestCount = {};
}, 1000);

app.use(function (req, res, next) {
    const userId = req.headers["user-id"];

    if(requestCount[userId]) {
        requestCount[userId]++;
        if (requestCount > 5) {
            res.status(404).send("No more requests will be approved!");
        } else {
            next();
        }
    } else {
        requestCount[userId] = 1;
        next();
    }
    
})
app.get("/user", function (req, res) {
    res.status(200).json({user : "john"});
});

app.post("/user", function (req, res) {
    res.status(200).json({user : "john"});
});

app.put("/user", function (req, res) {
    res.status(200).json({user : "john"});
});

app.listen(3000, () => {
    "Server is running on port 3000";
})