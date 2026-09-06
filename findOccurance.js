
// using for loop
// let nums = [12, 34, 56, 78, 55, 55, 33, 33];
// let count = {}; //Empty object to store number as key and frequency as value
// for (let i = 1; i < nums.length; i++) {
//   count[nums[i]] = (count[nums[i]] || 0) + 1;
// }
// console.log(count);

// using for of loop
// let nums = [12, 34, 56, 78, 55, 55, 33, 33];
// let count = {}; //Empty object to store number as key and frequency as value
// for(let obj of nums){
//     count[obj]=(count[obj] || 0) + 1;
// }
// console.log(count);

// using forEach
let nums = [12, 34, 56, 78, 55, 55, 33, 33];
let count = {}; //Empty object to store number as key and frequency as value
nums.forEach(obj=>{
count[obj]=(count[obj] || 0) + 1;
})
console.log(count);