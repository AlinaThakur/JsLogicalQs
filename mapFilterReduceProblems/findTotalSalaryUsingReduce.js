// Create an array of employees
let employees = [
    { name: "A", salary: 30000 },
    { name: "B", salary: 40000 },
    { name: "C", salary: 50000 }
];

// Add all employee salaries using reduce()
// total = running total
// employee = current employee object
// 0 = starting value of total
let totalSalary = employees.reduce(
    (total, employee) => total + employee.salary,
    0
);

// Print the total salary
console.log(totalSalary);