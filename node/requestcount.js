
const express = require("express");
const app = express();

let requestCount = 0;

app.use(function (req, res, next) {
    requestCount++;
    next();
})

app.get("/", function (req, res) {
    res.send("Clicked!");
});

app.post("/", function (req, res) {
    res.send("Clicked!");
});

app.put("/", function (req, res) {
    res.send("Clicked!");
});

app.get("/requestCount", function (req, res) {
    res.status(200).json({requestCount});
});

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});