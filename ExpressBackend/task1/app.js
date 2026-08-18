const fs = require("fs");
const express = require("express");
const app = express();

app.use(express.json());

// ## starter part ##
//array w/ 3 users
let data = [
    { name: "Kata", age: 20, isFavorited: true },
    { name: "Nara", age: 23, isFavorited: false },
    { name: "third Person", age: 99, isFavorited: false }
]
//write it down
fs.writeFileSync("data.json", JSON.stringify(data));
// ############# //

app.post("/users", function(req, res){
    //read
    let content = JSON.parse(fs.readFileSync("data.json"))
    // push
    content.push(req.body);
    //write back
    fs.writeFileSync("data.json", JSON.stringify(content));
    //tell
    res.json(JSON.parse(fs.readFileSync("data.json")));
})
app.get("/users", function(req, res){
    //tell
    res.json(JSON.parse(fs.readFileSync("data.json")));
})


app.get("/", function(req, res){
    console.log("pinged");
    res.send("ping succesful");
})

app.listen(3000, function(){
    console.log("starting server in 3000");
})

/**
 * test incoming data
{
    "name": "Test User",
    "age": 30
}
 */
