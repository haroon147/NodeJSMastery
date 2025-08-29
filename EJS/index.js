const express = require("express");
const path = require("path");

const app = express();
//set the view engine as ejs
app.set("view engine", "ejs");

//set the directory for the views

app.set("views", path.join(__dirname + "/views"));

const products = [
  {
    id: 1,
    name: "Soap",
    price: 120,
  },
  {
    id: 2,
    name: "Surf",
    price: 10,
  },
  {
    id: 3,
    name: "oil",
    price: 120,
  },
];

app.get("/", (req, res) => {
  res.render("home", { title: "home", products: products });
});
app.get("/about", (req, res) => {
  res.render("about", { title: "about" });
});

app.listen(3000, () => {
  console.log("server running");
});
