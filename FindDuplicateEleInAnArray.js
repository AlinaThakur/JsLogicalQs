
// using nested loop
// let a=[1,2,2,3,4,5,5];

// for(let i=0;i<a.length;i++){
//     for(let j=i+1;j<a.length;j++){
//         if(a[i]===a[j]){
//             console.log("Duplicate: ",a[i]);
//         }
//     }
// }

// Using set
let a=[1,2,3,3,4,4,5];
let duplicate=new Set();
for(let i=0;i<a.length;i++){
    if(duplicate.has(a[i])){
        console.log("Duplicate: ",a[i]);
    }else{
        duplicate.add(a[i]);
    }
}