const fs = require("fs");
const express = require("express");
const app = express();

app.use(express.json());

//starter data
let data = [
    { name: "Kata", age: 20, isFavorited: true, id: 1 },
    { name: "Nara", age: 23, isFavorited: false, id: 2 },
    { name: "third Person", age: 99, isFavorited: false, id: 3 }
]
fs.writeFileSync("data.json", JSON.stringify(data));

app.post("/users", function(req, res){
    //read
    let content = JSON.parse(fs.readFileSync("data.json"));
    let newContent = req.body;
    if (content.length > 0){
        newContent.id = content[content.length - 1].id + 1;
    } else {
        newContent.id = 1;
    }
    // push
    content.push(newContent);
    //write
    fs.writeFileSync("data.json" ,JSON.stringify(content));
    //show
    res.json(JSON.parse(fs.readFileSync("data.json")));
})

app.get("/", function(req, res){
    res.send("ping");
})
app.get("/users", function(req, res){
    res.json(JSON.parse(fs.readFileSync("data.json")));
})
app.get("/users/:id", function(req, res){
    //read
    let content = JSON.parse(fs.readFileSync("data.json"));
    //checking, until complete
    for (let i = 0; i < content.length; i++){
        if (Number(req.params.id) == content[i].id){
            res.json(content[i]);
            return;
        }
    }
    //if not found
    res.send("User with ID: " + req.params.id + " is not found");
})

app.delete("/users/:id", function(req, res){
    //read 
    let content = JSON.parse(fs.readFileSync("data.json"));
    //checking, until complete
    for (let i = 0; i < content.length; i++){
        if (Number(req.params.id) == content[i].id){
            content.splice(i, 1);
            //rewrite
            fs.writeFileSync("data.json", JSON.stringify(content));
            //tell
            res.send("User ID: " + req.params.id + " has been deleted");
            return;
        }
    }
    //if not found
    res.send("User with ID: " + req.params.id + " is not found");
});

app.listen(3000, function(){
    console.log("starting in port 3000...");
})



