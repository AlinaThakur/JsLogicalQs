// 1. Using Math.max() / Math.min() 
// let a=[10,20,30,40,50];

// let min=Math.min(...a);

// console.log(min);


// let max=Math.max(...a);
// console.log(max);


// 2. Using for loop 
// let a=[10,20,30,40,50];
// let min=a[0];
// let max=[0];
// for(let i=1;i<a.length;i++){
//     if(a[i]>max){
//         max=a[i];
//     }
//     if(a[i]<min){
//         min=a[i];
//     }

// }
// console.log(max);
// console.log(min);


// 3. Using reduce()
let a=[11,2,3,4,5,23,45];

let min=a.reduce((a,c)=> a<c ? a : c);
console.log(min);


let max=a.reduce((a,c)=> a>c ? a : c);
console.log(max);
