let num=102345;
let count=0;

if(num===0){
    return 1;
}

while (num > 0) {
        num = Math.floor(num / 10);
        count++;
}
console.log(count);