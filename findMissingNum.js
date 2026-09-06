// let arr = [1, 2, 3, 5, 6];

// // Check every number from 1 to 6
// for (let i = 1; i <= 6; i++) {

//     // Assume the current number is not found
//     let found = false;

//     // Search the current number inside the array
//     for (let j = 0; j < arr.length; j++) {

//         // Check if array element is equal to current number
//         if (arr[j] === i) {

//             // Number is found in the array
//             found = true;

//             // Stop searching because number is found
//             break;
//         }
//     }

//     // If current number was not found in the array
//     if (!found) {

//         // Print the missing number
//         console.log("Missing number:", i);

//         // Stop the loop because missing number is found
//         break;
//     }
// }


let arr = [1, 2, 3, 5, 6]; // Array with one missing number (4)

let set = new Set(arr); // Convert array into a Set for fast searching

// Check every number from 1 to 6
for (let i = 1; i <= 6; i++) {

    // If the current number is not in the Set
    if (!set.has(i)) {

        // Print the missing number
        console.log(i);

        // Stop the loop after finding it
        break;
    }
}