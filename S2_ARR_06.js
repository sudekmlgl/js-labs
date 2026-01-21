function activeUserNames(users) {
  return users
    .filter(user => user.active)
    .map(user => user.name.toUpperCase())
    .sort();
}
const users = [
  { id: 1, name: "Ali", active: true },
  { id: 2, name: "Zeynep", active: false },
  { id: 3, name: "Mehmet", active: true },
  { id: 4, name: "Ayşe", active: true }
];

console.log(activeUserNames(users));
