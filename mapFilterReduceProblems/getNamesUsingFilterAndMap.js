let users = [
    { name: "A", active: true },
    { name: "B", active: false },
    { name: "C", active: true }
];

// Output: ["A", "C"]


let result=users
            .filter(a=>a.active)
            .map(names=>names.name);
            console.log(result);