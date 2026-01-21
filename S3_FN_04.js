const nums = [1, 2, 3, 4, 5, 6];


const result = nums
  .filter(n => n % 2 === 0)   // çiftler
  .map(n => n * n)            // kareleri
  .reduce((sum, n) => sum + n, 0); // toplam


console.log(result);
