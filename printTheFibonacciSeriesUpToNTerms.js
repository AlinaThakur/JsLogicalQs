    console.log("All Fibonacci Series");

let num = 10;

let fNum = 0;
let sNum = 1;
let nextNum = 0;


for (let i = 1; i <= num; i++) {
    console.log(fNum);

    nextNum = fNum + sNum;
    fNum = sNum;
    sNum = nextNum;
}