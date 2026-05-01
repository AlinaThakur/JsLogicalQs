let a = 10;
let b = 20;
let temp;

temp = a; // store a in temp
a = b;    // assign b to a
b = temp; // assign temp (old a) to b

console.log("a =", a);
console.log("b =", b);