function isEven(num) {
  return new Promise((resolve, reject) => {
    if (num % 2 === 0) {
      resolve("Even");
    } else {
      reject("Odd");
    }
  });
}

isEven(6).then(result => 
  console.log(result) 
).catch(err => 
  console.log(err) 
);
