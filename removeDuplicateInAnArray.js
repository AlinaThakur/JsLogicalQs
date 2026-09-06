
// using set
// const unique=[...new Set(a)];
// console.log(unique);


// for of
// let a=[1,2,3,3,4,4,5];
// let u=new Set(a);
// for(let obj of a){
//     u.add(obj);
// }
// // console.log(u);
// console.log([...u]);


// using for loop
let a=[1,2,3,3,4,4,5];
let unique = [];

for (let i = 0; i < a.length; i++) {
    // includes() checks whether the current element already exists in unique.
    if (!unique.includes(a[i])) {
        unique.push(a[i]);
    }
}
console.log(unique);

