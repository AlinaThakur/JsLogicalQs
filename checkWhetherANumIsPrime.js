let num = 8;
let isPrime = true;

if (num <= 1) {
    isPrime = false;
} else {
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            isPrime = false;
            break;
        }
    }
}
if(isPrime){
console.log(num," Is a prime no");
}else{
console.log(num," Is Not a prime no");

}