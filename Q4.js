
  function fetchUser() {
  return new Promise((resolve,reject) => {
    const sucess=true;
    setTimeout(() => {
        
        if(sucess){
            resolve("User fetched");
        }else{
            reject("failed!")
        }
    }, 1000); 
  });
}

function fetchPosts() {
  return new Promise((resolve,reject) => {
    const sucess1=true;

    setTimeout(() => {
        if(sucess1){
            resolve("Posts fetched");
        }else{
            reject("failed!")
        }
      
    }, 1000); 
  });
}

fetchUser()
  .then((result) => {
    console.log(result);  
    return fetchPosts(); 
  })
  .then((value) => {
    console.log(value);   
    console.log("All data ready"); 
  })
  .catch((err) => {
    console.error("Error:", err);
  });

