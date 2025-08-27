const firstmodule = require("./first-module");

try {
  console.log(firstmodule.add(10, 0));
} catch (err) {
  console.log("error found", err.message);
}


//module Wrapper
// (
// function(exports,require,module,__filename,__dirname)
// )

