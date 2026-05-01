let num = Number(prompt("Enter a number:")); //run in browser
// let num=-9; //run in terminal
let result = "";

if (num > 0) {
    result = "The number is positive.";
} else if (num < 0) {
    result = "The number is Negative.";
} else {
    result = "The number is Zero.";
}
console.log(result);