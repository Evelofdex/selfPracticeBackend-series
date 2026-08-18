const fs = require("fs");
const { type } = require("os");

let data = {
    user: "Kara", 
    age: 20, 
    favoriteGame: "X" 
};

let jsonUser = JSON.stringify(data);
console.log(jsonUser); 
console.log("with JSON stringify, the type is: " + typeof jsonUser);

//write it down
fs.writeFileSync("user.json", jsonUser);

let jsonUserParse = JSON.parse(fs.readFileSync("user.json", "utf-8"));
console.log(jsonUserParse);

console.log("after JSON parse, now the type is: " + typeof jsonUserParse);




