const atLeast = min => n => n >= min;


const nums = [1, 3, 5, 7, 9];


const result = nums.filter(atLeast(5));


console.log(result);
