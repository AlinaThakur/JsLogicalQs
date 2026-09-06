let employees = [
    { name: "A", salary: 30000 },
    { name: "B", salary: 40000 },
    { name: "C", salary: 70000 },
    { name: "D", salary: 90000 }

];

let result=employees.filter(emp=>emp.salary>50000);
console.log(result);