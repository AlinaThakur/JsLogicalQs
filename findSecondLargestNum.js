

// Using sort()
// let arr = [10, 5, 20, 8, 15];

// arr.sort((a, b) => b - a);

// console.log(arr[1]); // 15


// if duplicates are possible
let a=[12,34,23,23];
let unique=[...new Set(a)];
unique.sort((a,b)=>b-a);
console.log(unique[1]);

