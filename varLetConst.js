// we cant change any value after using const but we can change it after using var and let.
const a=4;
console.log(a);
a=10;       // error
console.log(a);


//redefinition is allowed in javascript
// we can change var to const and const to var
var a=5;
console.log(a);
var a=7;      // allowed
const a=8;    // not allowed 