// let arr = [10, 5, 8, 25, 3];

// let max = arr[0];

// for (let i = 1; i < arr.length; i++) {
//     if (arr[i] > max) {
//         max = arr[i];
//     }
// }

// console.log("Largest number:", max);


let arr = [10, 5, 8, 55, 3];

let max = Math.max(...arr);

console.log("Largest number:", max);