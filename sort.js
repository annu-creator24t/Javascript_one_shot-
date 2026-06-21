let arr=[1,-9,-2,7];
console.log(arr);

// it will return wrong order for negative values
arr=arr.sort();
console.log(arr);

// increasing order
arr=arr.sort((a,b)=> b-a);
console.log(arr);

// decreasing order
arr=arr.sort((a,b)=> b-a);
console.log(arr);

// absolute sort
arr=arr.sort((a,b)=>Math.abs(a)-Math.abs(b));
console.log(arr);