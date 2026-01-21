const people = [
  { name: "Ali", age: 30 },
  { name: "Ayşe", age: 25 },
  { name: "Mehmet", age: 35 }
];


people.sort((a, b) => a.age - b.age);


console.log(people);
