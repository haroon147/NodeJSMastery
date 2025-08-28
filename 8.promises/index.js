//promise

function delayFn(time) {
  return new Promise((resolve) => setTimeout(resolve, time));
}

console.log("Promise Lecture Starts");

delayFn(2000).then(() => console.log("After 2 Seconds Promise Resolve"));

console.log("end");

function divideFn(num1, num2) {
  return new Promise((resolve, reject) => {
    if (num2 === 0) {
      reject("cannot perform a Division by 0");
    } else {
      resolve(num1 / num2);
    }
  });
}

divideFn(10, 2)
  .then((result) => console.log(result, 'Result'))
  .catch((err) => console.log(err,'Error'));
