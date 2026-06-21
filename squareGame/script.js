let clr = "red";

// Square 1
let s1 = document.getElementById("sq1");

s1.addEventListener("mouseenter", function () {
    let r1 = Math.floor(Math.random() * 256);
    let r2 = Math.floor(Math.random() * 256);
    let r3 = Math.floor(Math.random() * 256);

    s1.style.backgroundColor = `rgb(${r1}, ${r2}, ${r3})`;
});

s1.addEventListener("mouseleave", function () {
    s1.style.backgroundColor = "white";
});

// Square 2
let s2 = document.getElementById("sq2");

s2.addEventListener("mouseenter", function () {
    if (clr === "red") {
        s2.style.backgroundColor = "red";
        clr = "green";
    } 
    else if (clr === "green") {
        s2.style.backgroundColor = "green";
        clr = "blue";
    } 
    else {
        s2.style.backgroundColor = "blue";
        clr = "red";
    }
});

s2.addEventListener("mouseleave", function () {
    s2.style.backgroundColor = "white";
});

// Square 3
let s3 = document.getElementById("sq3");

s3.addEventListener("mouseenter", function () {
    let r1 = Math.floor(Math.random() * 256);
    let r2 = Math.floor(Math.random() * 256);
    let r3 = Math.floor(Math.random() * 256);

    s3.style.backgroundColor = `rgb(${r1}, ${r2}, ${r3})`;
});

s3.addEventListener("mouseleave", function () {
    s3.style.backgroundColor = "white";
});

// Square 4
let s4 = document.getElementById("sq4");

s4.addEventListener("click", function () {
    let r1 = Math.floor(Math.random() * 256);
    let r2 = Math.floor(Math.random() * 256);
    let r3 = Math.floor(Math.random() * 256);

    s1.style.backgroundColor = `rgb(${r1}, 0, 0)`;
    s2.style.backgroundColor = `rgb(0, ${r2}, 0)`;
    s3.style.backgroundColor = `rgb(0, 0, ${r3})`;
});

s4.addEventListener("dblclick", function () {
    s1.style.backgroundColor = "white";
    s2.style.backgroundColor = "white";
    s3.style.backgroundColor = "white";
});