// reduce() is used when you want to combine all elements of an array into a single value.

let arr = [1, 2, 3, 4];

let sum = arr.reduce((acc, ele) => {
    return acc + ele;
}, 0);

console.log(sum);

  // or
let arr = [1, 2, 3, 4];
let x=arr.reduce(function(a,b){
    return a+b;
})
console.log(x);