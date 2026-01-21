function isArray(value) {
  return Array.isArray(value);
}

console.log(isArray([]));           // true
console.log(isArray([1, 2, 3]));    // true
console.log(isArray({}));           // false
console.log(isArray({ a: 1 }));     // false
console.log(isArray("hello"));      // false
console.log(isArray(123));          // false
