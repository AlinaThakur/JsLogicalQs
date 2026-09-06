let users = [
    { name: "Pooja", age: 22 },
    { name: "Rahul", age: 25 },
    { name: "Amit", age: 30 }
];

// Extract only ages
let ages = users.map(user => user.age);

console.log(ages);