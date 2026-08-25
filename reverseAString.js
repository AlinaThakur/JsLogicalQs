
// // 1. Reverse a string using for loop
// let s="Hello";
// for(let i=s.length-1;i>=0;i--){
// console.log(s[i]);
// }


// 2. Reverse a string using for loop
// let s="Hello";
// let rev="";
// for(let i=s.length-1;i>=0;i--){
//     // rev +=s[i];
//     rev=rev+s[i];
// }
// console.log(rev);


// 3. Using split(), reverse(), join() 
// let s="Hello";
// let rev=s.split("").reverse().join("");
// console.log(rev);


// 4. Using for...of
// let s="Hello";
// let rev="";
// for(let value of s){
//     // Take the new character and put it in front of whatever is already in rev.
//     // Iterations:
//     // ch = H → rev = H
//     // ch = e → rev = eH
//     // ch = l → rev = leH
//     // ch = l → rev = lleH
//     // ch = o → rev = olleH
//     rev=value+rev;
// }
// console.log(rev);



// 5. Using reduce()
// let s = "Hello";

// // [...s] converts the string into an array
// // because reduce() is an array method, not a string method
// // ["H", "e", "l", "l", "o"]

// let rev = [...s].reduce(
//     (acc, curr) => curr + acc, // curr = current character, acc = previous result
//     ""                          // initial value of acc is an empty string
// );

// // Iterations:
// // curr = H → H
// // curr = e → eH
// // curr = l → leH
// // curr = l → lleH
// // curr = o → olleH

// console.log(rev); // Output: olleH


// 6.using recursion
// Base condition: stop when string becomes empty
function reverse(s){
    if(s===""){
        return "";
    }else{
    // s.slice(1) → removes the first character
    // Example: "Hello".slice(1) → "ello"
    
    // s[0] → gets the first character
    // Example: "Hello"[0] → "H"

    // Reverse the remaining string, then add the first character at the end
      return  reverse(s.slice(1))+s[0];
    }
}
console.log(reverse("Hello")); // olleH