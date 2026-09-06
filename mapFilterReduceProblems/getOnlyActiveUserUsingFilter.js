let users = [
    { name: "A", active: true },
    { name: "B", active: false },
    { name: "C", active: true }
];

// Output:
// [
//   { name: "A", active: true },
//   { name: "C", active: true }
// ]

// a => a.active means a => a.active === true
// a.active means "give me the active value of this user." It is not creating or assuming true.
let activeDemo=users.filter(a=>a.active);
console.log(activeDemo);