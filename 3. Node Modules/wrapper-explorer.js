console.log("node module weapper demo");

console.log("__filename", __filename);

console.log("__direname", __dirname);

module.exports.greets = (name)=>{
  console.log("Hello",name);
}