// A callback function is a function that is passed as an argument to another function and is executed later by that function.

// Callbacks are used to execute a function after another function has completed its task.
// They are especially useful for handling asynchronous operations such as API calls, file reading, database queries, and timers, without blocking the execution of the program.

// Drawback - Excessive nesting of callbacks leads to callback hell, making code difficult to read, debug, and maintain. This is why modern JavaScript uses Promises and async/await
function greet(name, callback) {
    console.log("Hello " + name);
    callback();
}

function sayBye() {
    console.log("Goodbye!");
}

greet("Annu", sayBye);

// Hello Annu
// Goodbye!