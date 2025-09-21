
function delay(ms) {
  return new Promise((resolve, reject) => {
    let success =true;
    setTimeout(() => {
      if (success) {
         resolve("Done!");
      } else {
        reject("failed!"); 
      }
    }, ms);
  });
}

async function runDelay() {
  try {
    const result = await delay(2000); 
    console.log(result);
  } catch (error) {
    console.log(error); 
  }
}

runDelay();
