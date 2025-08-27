function add(a, b) {
  if (b == 0) {
    throw new Error("divide by zero is not Allowed");
  }
  return a + b;
}

function divide(a, b) {
  if (a == 0) {
    throw new Error("a value cannot be Null");
  }
  return a / b;
}

function minus(a, b) {
  return a - b;
}

module.exports = { add, minus, divide };
