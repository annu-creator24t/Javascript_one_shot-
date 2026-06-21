// Convert all negative numbers to positive numbers.

// Original Array
let arr = [1, -6, -3, 8];

console.log("Original Array:", arr);



// --------------------
// Method 1: Using Loop
// --------------------

// Math.abs() returns the absolute value of a number.

let brr = [];

for (const ele of arr) {
    brr.push(Math.abs(ele));
}

console.log("Using Loop:", brr);



// --------------------
// Method 2: Using map()
// --------------------

// map() is used when you want to transform every element of an array.
// It returns a NEW array.
// Original array remains unchanged.

let crr = arr.map((ele) => {
    return Math.abs(ele);
});

console.log("Using map():", crr);



// --------------------
// Short Arrow Function
// --------------------

let drr = arr.map(ele => Math.abs(ele));

console.log("Using Short Arrow Function:", drr);



