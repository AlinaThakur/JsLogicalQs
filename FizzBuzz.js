// FizzBuzz is a program that 
// prints "Fizz" for numbers divisible by 3,
//  "Buzz" for 5, 
// and "FizzBuzz" for both.

for(let i=1;i<=20;i++){
    if(i%3===0 && i%5===0){
        console.log("FizzBuzz");
    }else if(i%3===0){
        console.log("Fizz");
    }else if(i%5===0){
        console.log("Buzz");
    }else{
        console.log(i);
    }
}