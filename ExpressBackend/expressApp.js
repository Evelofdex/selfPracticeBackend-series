const express = require("express");
const app = express();

app.use(express.json());

app.get("/", function(req, res){
    res.send("received ping");
})

app.post("/users", function(req, res){
    console.log(req.body);
    res.send("caught it")
})

app.listen(3000, function(){
    console.log("runing in, localhost port 3000");
})

