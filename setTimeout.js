// setTimeout -> setTimeout() is a browser/JavaScript API that schedules a callback function to execute after a specified minimum delay. 
// It does not block the main thread. Once the timer expires, 
// the callback is placed in the callback queue and executed when the call stack becomes empty through the event loop mechanism.



// write a code to print 1 to 10 after a delay of 1 sec
for (let i = 1; i <= 10; i++) {
    setTimeout(() => {
        console.log(i);
    }, i * 1000);
}