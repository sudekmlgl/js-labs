function sumNested(matrix) {
let sum = 0;
for (let i = 0; i < matrix.length; i++) {
const row = matrix[i];
for (let j = 0; j < row.length; j++) {
 sum += row[j];
}
}
return sum;
}
console.log(sumNested([[1, 2, 3], [4, 5], [6]]));
console.log(sumNested([[10, 20], [30], [40, 50]]));
console.log(sumNested([]));
