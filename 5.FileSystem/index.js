const fs = require("fs");
const path = require("path");

//create a new Folder into direcotry
const dataFolder = path.join(__dirname, "data");
if (!fs.existsSync(dataFolder)) {
  fs.mkdirSync(dataFolder);
  console.log("Data Folder Created");
}

//synchronous way of creating the file

const filePath = path.join(dataFolder, "example.txt");
//writing inside a file
fs.writeFileSync(filePath, "HELLO fROM fILE");
console.log("File Created Sucessfully");

///AppendFile
fs.appendFileSync(filePath, "AppendContent");

const readContentofFile = fs.readFileSync(filePath, "utf8");
console.log(readContentofFile);

//asynchronous way of creating the file
const asyncFile = path.join(dataFolder, "async-example.text");
//writing inside asynchronous file
fs.writeFile(asyncFile, "Hello Async Node.js", (err) => {
  if (err) throw err;
  console.log("Asynchronous file Created");
});
//reading from the asynchronous file
fs.readFile(asyncFile, "utf-8", (err, data) => {
  if (err) throw err;
  console.log(data);

  //append file in AsyncFile
  fs.appendFile(asyncFile, "\n Appended in Async File", (err) => {
    if (err) throw err;

    fs.readFile(asyncFile, "utf8", (err, updatedData) => {
  if (err) throw err;
  console.log(updatedData);
}); 
  });
});


