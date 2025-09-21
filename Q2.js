function addNumbers(a, b, callback) {
  const sum = a + b;
  callback(sum);
}

addNumbers(3, 4, function(result) {
  console.log("Sum is:", result); 
});
