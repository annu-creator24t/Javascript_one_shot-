// write a code to genrate a random integer between 0 and 9(included)
let num=Math.floor(Math.random()*10);
console.log(num);


// write a code to genrate a random integer between 0 and 10(included)

let num = Math.floor(Math.random() * 11);
console.log(num);


// write a code to genrate a random integer between -10 and 10(included)
let num = Math.floor(Math.random() * (10 - (-10) + 1)) - 10;
console.log(num);




// Random integer between min and max (both included)
let num = Math.floor(Math.random() * (max - min + 1)) + min;

// Math.ceil() gives 1 till specific number.
// Math.floor() gives 0 till specific number.