const loadash = require("lodash");

const names = [
  "honey",
  "Abdullah",
  "eissa",
  "Mussa",
  "Ahmad",
  "Hamd",
  "Ayesha",
];

const capitalize = loadash.map(names, loadash.capitalize);

console.log(capitalize);
