function sumUntil(nums, threshold) {
  let sum = 0;
  for (let i = 0; i < nums.length; i++) {
    if (sum + nums[i] > threshold) {
      break;
    }
    sum += nums[i];
  }
  return sum;
}
console.log(sumUntil([2, 4, 6, 8], 10)); // 6  (2 + 4)
console.log(sumUntil([1, 2, 3, 4], 100)); // 10
console.log(sumUntil([5, 5, 5], 9)); // 0
