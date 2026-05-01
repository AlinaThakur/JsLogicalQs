let num1 = Number(prompt("Enter First Number: "));
let num2 = Number(prompt("Enter Second Number: "));
let num3 = Number(prompt("Enter Third Number: "));
let result;
if(num1>=num2 && num1>=num3){
    result = "Num1 is Largest.";
}else if(num2>=num1 && num2>=num3){
    result = "Num2 is Largest.";

}else{
    result = "Num3 is Largest.";

}
console.log(result);
