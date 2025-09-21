
function fetchData(callback) {
  setTimeout(() => {
    callback("Data fetched!");
    },2000);
}

fetchData(function(message){
    console.log(message);
});
