let num1 = Number(prompt("Enter First Number: "));
let num2 = Number(prompt("Enter Second Number: "));

let result;

if (num1 > num2) {
    result = "Num1 is Largest.";
} else if (num2 > num1) {
    result = "Num2 is Largest.";
} else {
    result = "Both numbers are equal.";
}

console.log(result);
