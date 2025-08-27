const path = require("path");

console.log("Path of Directory", path.dirname(__filename));

console.log("Path of Directory", path.basename(__filename));

console.log("Path of Directory", path.extname(__filename));

const pathjoin = path.join("/user", "documents", "node", "projects");

console.log("Joined Path", pathjoin);

const normalizePath = path.normalize("/user/documment/../node/projects");

console.log("NormalizedPath", normalizePath);
