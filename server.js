// require http module => core module

const http = require("http");

// create Port
const Port = 3000;
// create server
http
  .createServer((request, response) => {
    response.end(" <h1> hello world </h1>");
    response.start(" <h1>  world </h1>");
  })
  .listen(Port);

//run the server
console.log(`server is running on port http://localhost:${Port}`);

//create file using fs module
//require fs module => core module
const fs = require("fs");

//create file welcome.txt using fs

// fs.writeFile("welcome.txt", "Hello node", (error)=> {
//     error ? console.log (error) : console.log (" file created successfully")

// })

// read file using fs module synchronous way => blocking code
//step 1
console.log("start reading file");

//step2
const data = fs.readFileSync("welcome.txt");
console.log(data.toString());
// step 3
console.log("finishing");


// read file using fs module Asynchronous way => non-blocking code

//step 1    
console.log("start reading file");

//step2
fs.readFile("welcome.txt", (error,data)=> {
    (error)? console.log (error) : console.log (data.toString())
})
// step 3
console.log("finishing");