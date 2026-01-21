function flatten1(arr) {
const result = [];
arr.forEach(item => {
if (Array.isArray(item)) {
result.push(...item);
} else {
result.push(item);
}
});
return result;
}
console.log(flatten1([1, [2, 3], 4]));
console.log(flatten1([1, [2, [3]], 4]));
console.log(flatten1([[1, 2], [3, 4]]));
