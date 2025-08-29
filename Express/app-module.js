const express = require("express");

const app = express();
//application level setting
//pass a EJS as a View-Engine
app.set("view-engine", "ejs");

app.get("/", (req, res) => {
  res.send("Home");
});

app.get("/api/data", (req, res) => {
  res.json({
    message: "Data",
    data: req.body,
  });
});

//middleware
app.use((err,req,res,next)=>{
  console.log(err.stack)
  res.status(500).send()
}
)