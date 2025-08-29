const express = require("express");

const app = express();

//create a middleWare
const myFirstMiddleWare = (req, res, next) => {
  console.log("this is first middleware will run on every request");
  next(); //next step is not executed if we comment this one
};

app.use(myFirstMiddleWare);

app.get("/", (req, res) => {
  res.send("Home Page");
});

app.get("/about", (req, res) => {
  res.send("About Page");
});

app.get("/contact", (req, res) => {
  res.send("Contact Us page");
});

app.listen(3000, (req, res) => {
  console.log("Server is running");
});
