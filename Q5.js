
function fetchUser() {
  return new Promise((resolve, reject) => {
    const success = true;
    setTimeout(() => {
      if (success) {
        resolve("User fetched");
      } else {
        reject("failed!");
      }
    }, 1000);
  });
}

function fetchPosts() {
  return new Promise((resolve, reject) => {
    const success1 = true;
    setTimeout(() => {
      if (success1) {
        resolve("Posts fetched");
      } else {
        reject("failed!");
      }
    }, 1000);
  });
}

async function fetchData() {
  try {
    const user = await fetchUser();
    console.log(user);  

    const post = await fetchPosts(); 
    console.log(post);  
    
    console.log("All data ready"); 
  } catch (error) {
    console.error("Error:", error);
  }
}

fetchData();

