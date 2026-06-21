// Math.abs() -> Returns positive value
console.log(Math.abs(-10)); // 10


// Math.max() -> Returns largest value
// in javascript we can use more than 1 value but in other languages we can only use 2 values at once

console.log(Math.max(10, 20, 30)); // 30


// Math.min() -> Returns smallest value
console.log(Math.min(10, 20, 30)); // 10


// Math.round() -> Nearest integer
console.log(Math.round(4.6)); // 5
console.log(Math.round(4.4)); // 4


// Math.floor() -> Always round down
console.log(Math.floor(4.9)); // 4


// Math.ceil() -> Always round up
console.log(Math.ceil(4.1)); // 5


// Math.trunc() -> Remove decimal part
console.log(Math.trunc(4.9)); // 4


// Math.pow(a, b) -> a raised to power b
console.log(Math.pow(2, 3)); // 8


// Modern way of power
console.log(2 ** 3); // 8


// Math.sqrt() -> Square root
console.log(Math.sqrt(25)); // 5

// Math.cbrt() -> Cube root
console.log(Math.cbrt(512)); // 8   


// Math.random() -> genrates a real Random number between 0 and 1
console.log(Math.random());


// Random number between 1 and 10
console.log(Math.floor(Math.random() * 10) + 1);


// Math.sign() -> Positive, Negative, or Zero
console.log(Math.sign(10));  // 1
console.log(Math.sign(-10)); // -1
console.log(Math.sign(0));   // 0


// Math.PI -> Value of Pi
console.log(Math.PI); // 3.141592653589793


// Largest element in array
let arr = [10, 50, 20, 80, 30];
console.log(Math.max(...arr)); // 80


// Smallest element in array
console.log(Math.min(...arr)); // 10


// Absolute difference
console.log(Math.abs(10 - 25)); // 15


// Generate OTP digit
console.log(Math.floor(Math.random() * 10));


// Generate 6-digit OTP
console.log(Math.floor(100000 + Math.random() * 900000));


// Square of a number
console.log(Math.pow(5, 2)); // 25


// Check positive or negative
console.log(Math.sign(-25)); // -1