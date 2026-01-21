try {
  {
    let message = "Hello from let";
    console.log("Inside block (let):", message);
  }


  console.log("Outside block (let):", message);

} catch (error) {
  console.log("Error with let:", error.message);
}

try {
  {
    var text = "Hello from var";
    console.log("Inside block (var):", text);
  }

  console.log("Outside block (var):", text);

} catch (error) {
  console.log("Error with var:", error.message);
}

// Explanation:
// let is block-scoped, so it cannot be accessed outside the block.
// var is function-scoped, so it can be accessed outside the block.
