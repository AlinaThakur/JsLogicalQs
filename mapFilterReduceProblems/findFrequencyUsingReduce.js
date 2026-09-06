// Create an array of numbers
let arr = [1, 2, 2, 3, 1, 2];

// Use reduce() to find the frequency of each number
let frequency = arr.reduce((count, num) => {

    // Check if num already exists in count
    // If it doesn't exist, use 0 as the starting count
    // Then add 1 to increase the frequency
    count[num] = (count[num] || 0) + 1;

    // Return the updated count object for the next iteration
    return count;

// Start reduce with an empty object
}, {});

// Print the final frequency object
console.log(frequency);