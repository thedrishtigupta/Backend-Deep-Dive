
const express = require("express");
const app = express();
let users = [{
    name : "John", kidneys : [{ healthy : false}],
}];

app.use(express.json());

app.get("/", function(req, res) {
    const johnKidneys = users[0].kidneys;
    const numberOfKidneys = johnKidneys.length;
    const healthyKidneys = johnKidneys.filter((kidney)=> kidney.healthy).length;
    const unhealthyKidneys = numberOfKidneys - healthyKidneys;
    res.json ({
        numberOfKidneys,
        healthyKidneys,
        unhealthyKidneys,
    });
});

app.post("/", function(req, res) {
    const isHealthy = req.body.isHealthy;
    users[0].kidneys.push({
        healthy: isHealthy,
    })
    res.json({
        msg: "done!",
    })
});

app.put("/", function(req, res) {
    if (atleast1bad()) {
        for (let i = 0; i < users[0].kidneys.length; i++) {
            users[0].kidneys[i].healthy = true;
        }
        res.json({});
    } else {
        res.status(411).json({
            msg : "No bad kidneys to change"
        });
    }
    
});

app.delete("/", function(req, res) {
    if (atleast1bad()) {
        users[0].kidneys = users[0].kidneys.filter(kidney => kidney.healthy);
        res.json({msg : "done"});
    } else {
        res.status(411).json({
            msg : "No bad kidneys to delete!"
        });
    }
    
});

function atleast1bad() {
    return users[0].kidneys.some(kidney => !kidney.healthy);
}


app.listen(3000, () => {
    console.log("Server running on port 3000");
})