const express = require("express");
function sum(n) {
    let ans = n * (n+1)/2;
    return ans;
}
const app = express();
app.get("/", function(req, res) {
    const n = req.query.n;
    const ans = sum(n);
    res.send(`Hi, your ans is : ${ans}`);
})
app.listen(3001, () => {
    console.log("Server is running on port 3000.")
});