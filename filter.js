// filter() goes through an entire array and keeps only the elements for which the callback returns true.

let arr = [1, 9, 2, 7, 4, 5, 6, 2, 8];

let ans = arr.filter((ele) => {
    return ele % 2 === 0;
});

console.log(ans);


// Why use filter() when we already have if-else?
// if-else is used to make decisions, while filter() is an array method used to create a new array containing only elements that satisfy a condition. Internally, filter() uses conditional logic, but it provides a cleaner and more declarative way to filter arrays.