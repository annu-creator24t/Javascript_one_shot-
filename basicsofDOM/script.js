             // query Selector

let x=document.querySelector("h2");
setTimeout(function(){
    x.style.color="red";
x.style.fontFamily="Gill Sans";
},4000)

let y=document.querySelector("h1");
setTimeout(function(){
    y.innerHTML="changed";
},2000) 

// querySelector() -> Returns first matching element.
// querySelectorAll() -> Returns all matching elements




                // Event Listeners

let x = document.getElementById("ele1");
x.addEventListener("click", function(){
    x.style.color = "yellow";
    x.style.backgroundColor = "red";
});    

let y = document.getElementById("ele2");
y.addEventListener("mouseenter", function(){
    y.style.color = "white";
    y.style.backgroundColor = "orange";
});

// An Event Listener is a JavaScript mechanism that listens for specific events such as clicks, mouse movements, keyboard presses,
//  or form submissions and executes a callback function when that event occurs.

// Click - button.addEventListener("click", callback);
// Mouse Enter - div.addEventListener("mouseenter", callback);
// Mouse Leave - div.addEventListener("mouseleave", callback);
// Key Down (Keyboard key pressed.) - document.addEventListener("keydown", callback);
// Input (User types.)- input.addEventListener("input", callback);
