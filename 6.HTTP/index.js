const http = require("http");

const server = http.createServer((req, res) => {
  //request the api and then we get the response back and pass the response back to the client
  console.log(req, "req");
  res.writeHead(200, { "content-type": "text/plain" });
  res.end("Hello Coming from the Node.js");
});
//
const port = 4000;

server.listen(port, (req, res) => {
  console.log("Server is Now Listening");
});
