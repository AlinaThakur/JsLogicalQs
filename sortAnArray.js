

// Using sort
// let a=[55,66,77,8,99];
// a.sort((a,b)=>a-b);
// console.log(a); //Asc order


// Descending order
// let a=[55,66,77,8,99];
// a.sort((a,b)=>b-a);
// console.log(a); //desc order

// because JavaScript's default sort() compares elements as strings.
// Sort strings alphabetically
// let str=['Pooja','Chandan','Aman','Rahul'];
// str.sort();
// console.log(str);

// using toSorted()
// let nums=[12,23,1,3,2];
// let sort = nums.toSorted((a,b)=>a-b);
// console.log(sort);
// console.log(nums);


// using for loop without using built in method
let a=[121,34,56];
for(let i=0;i<a.length;i++){
    for(let j=i+1;j<a.length;j++){
        if(a[i]>a[j]){
            let temp=a[i];
            a[i]=a[j];
            a[j]=temp;
        }
    }
}
console.log(a);
