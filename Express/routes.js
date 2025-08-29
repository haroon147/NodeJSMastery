const express = require("express");

const app = express();
//all products
app.get("/products", (req, res) => {
  const products = [
    { id: 1, label: "product 1", price: 120 },
    { id: 2, label: "product 2", price: 120 },
    { id: 3, label: "product 3", price: 110 },
  ];
  res.json(products);
});
//singleProduct

app.get("/products/:id", (req, res) => {
  console.log("req params", req.params);

  const id = parseInt(req.params.id); //pass the specific id as a argument
  const products = [
    { id: 1, label: "product 1", price: 120 },
    { id: 2, label: "product 2", price: 120 },
    { id: 3, label: "product 3", price: 110 },
  ];

  const getSingleProduct = products.find((product) => product.id === id);

  if (getSingleProduct) {
    res.json(getSingleProduct);
  } else {
    res.status(404).send("Product is not FOund");
  }
});

app.listen(3000, (req, res) => {
  console.log("Server Started");
});
