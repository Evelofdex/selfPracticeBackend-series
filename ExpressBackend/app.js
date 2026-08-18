const fs = require("fs");

let data = [
    { name: "Kata", age: 20, isFavorited: true },
    { name: "Nara", age: 23, isFavorited: false },
    { name: "third Person", age: 99, isFavorited: false }
]
//write it down
fs.writeFileSync("users.json" ,JSON.stringify(data));
//parse it for more comfort reading in the console log(rather than long string)
let parsedData = JSON.parse(fs.readFileSync("users.json"));
//check the orignial
console.log("original:")
console.log(parsedData);

function addUser(newData){
    //read from previous file
    let dataContent = fs.readFileSync("users.json");
    //parse and put it into an array
    let arrData = JSON.parse(dataContent);
    //add the new data
    arrData.push(newData);
    //write it down
    fs.writeFileSync("users.json", JSON.stringify(arrData));
}
addUser({ name: "New Person", age: 25, isFavorited: false });
//now check the file again
console.log("after: ");
console.log(JSON.parse(fs.readFileSync("users.json"))); //for some reason I felt comfortable doing it like that rather passing it with variables to variables

