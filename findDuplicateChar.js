// find duplicate using set and for of loop
// let s="Book";
// let duplicate=new Set();
// for(let ch of s){
//     if(duplicate.has(ch)){
// console.log("Duplicate Char: ",ch);
//     }else{
//         duplicate.add(ch);
//     }
// }

// fincd duplicate char using nested for loop
// for(let i=1;i<s.length;i++){
//     for(let j=i+1;j<s.length;j++){
//         if(s[i]===s[j]){
//             console.log("Duplicate char: ",s[i]);
//             break;
//         }
//     }
// }

// using for loop and set class
let s = "Book";
let duplicate = new Set();
for (let i = 1; i < s.length; i++) {
  // Check if the current character is already present in Set

  if (duplicate.has(s[i])) {
    // If present, the character is a duplicate

    console.log("Duplicate Char: ", s[i]);
  } else {
    // If not present, add the character to Set

    duplicate.add(s[i]);
  }
}
