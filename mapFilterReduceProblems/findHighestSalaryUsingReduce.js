// let employees = [
//     { name: "A", salary: 40000 },
//     { name: "B", salary: 60000 },
//     { name: "C", salary: 50000 },
//     { name: "D", salary: 70000 }
// ];

// // Find the highest salary
// let highestSalary = employees.reduce(
//     (max, employee) => Math.max(max, employee.salary),
//     0
// );

// console.log(highestSalary);



// Using ternary operator
let employees = [
    { name: "A", salary: 40000 },
    { name: "B", salary: 60000 },
    { name: "C", salary: 50000 },
    { name: "D", salary: 70000 }
];

let highestSalary = employees.reduce(
    (max, employee) => employee.salary > max ? employee.salary : max,
    0
);

console.log(highestSalary);