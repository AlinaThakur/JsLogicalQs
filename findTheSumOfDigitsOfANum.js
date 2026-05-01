let num=234;
let sum=0;
let rem=0;
while(num>0){
    rem=num%10;
    sum=sum+rem;
    num=Math.floor(num/10);
}
console.log(sum);