const fs = require("fs");
const path = require("path");

const dataFolder = path.join(__dirname, "data");

if (!fs.existsSync(dataFolder)) {
  fs.mkdirSync(dataFolder);
  console.log("Data Folder Created");
}

const filePath = path.join(dataFolder, "example.txt");
//synchronous way of creating the file
fs.writeFileSync(filePath, "HELLO fROM fILE");
console.log("File Created Sucessfully");
