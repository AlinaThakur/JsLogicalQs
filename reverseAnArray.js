// Using reverse 
// let s=[1,2,3,4,5];
// s.reverse();
// console.log(s); //⚠️ reverse() changes the original array.


// Using for loop ⭐
// let a=[10,20,30,40,50];
// let rev=[];
// for(let i=a.length-1;i>=0;i--){
//     rev.push(a[i]);
// }
// console.log(rev);


// Using for of
// let a=[12,34,23,55,1];
// let rev=[];
// for(let value of a){
//     rev.unshift(value);
// }
// console.log(rev);


// Using spread and reverse
let a=[1,2,3,4,5];
let rev=[...a].reverse();
console.log(rev);