// Create an array containing the prices
let prices = [100, 200, 300, 400];

// Use reduce() to calculate the total of all prices
// sum = running total, price = current array value
// 0 = initial value of sum
let total = prices.reduce((sum, price) => sum + price, 0);

// Print the final total price
console.log(total);