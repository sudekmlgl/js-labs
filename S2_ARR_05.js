function stats(nums) {
  if (nums.length === 0) {
    return null;
  }

  let min = nums[0];
  let max = nums[0];
  let sum = 0;

  nums.forEach(num => {
    if (num < min) {
      min = num;
    }

    if (num > max) {
      max = num;
    }

    sum += num;
  });

  const avg = sum / nums.length;

  return { min, max, avg };
}
console.log(stats([1, 2, 3, 4, 5]));
console.log(stats([10]));
console.log(stats([]));
