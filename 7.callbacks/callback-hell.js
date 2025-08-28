const fs = require("fs");

fs.readFile("input.txt", "utf-8", (err, data) => {
  if (err) {
    console.log("Error Reading the File", err);
  }
  const modifyData = data.toUpperCase();

  fs.writeFile("output.txt", modifyData, (err) => {
    if (err) {
      console.log("Error Reading Data", err);
      return;
    }
    fs.readFile("output.txt", "utf8", (err, data) => {
      if (err) {
        console.log("Error reading File", err);
        return;
      }
      console.log(data);
    });
  });
});
