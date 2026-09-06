
// 1. Using nested for loops
// let s = "Book";

// for (let i = 0; i < s.length; i++) {
//     let count = 0;

//     for (let j = 0; j < s.length; j++) {
//         if (s[i] === s[j]) {
//             count++;
//         }
//     }

//     console.log(s[i], count);
// }


// using object
let s="level";
let count={};
for(let i=0;i<s.length;i++){
        // s[i] → current character and used as the key/property
    // count[s[i]] → current frequency/value of that character
    // || 0 → if character doesn't exist, use 0
    // + 1 → increase the character's frequency by 1
//  s[i] = key
// (count[s[i]] || 0) + 1 = value
    count[s[i]]=(count[s[i]]||0)+1;
}
console.log(count);