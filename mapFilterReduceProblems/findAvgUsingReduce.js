let nums = [10, 20, 30, 40, 50];

// Calculate the sum of all numbers
let sum = nums.reduce((total, num) => total + num, 0);

// Calculate the average
let average = sum / nums.length;

console.log(average);