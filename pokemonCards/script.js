let main = document.getElementById("main");

let arr = [
    "https://i.pinimg.com/736x/af/38/83/af3883cee6e8fe80242aff571cc631fc.jpg",
    "https://i.pinimg.com/736x/52/7a/b2/527ab2528083115099c5b543029a62a0.jpg",
    "https://i.pinimg.com/736x/fd/81/18/fd8118ad8ccfdad677aa27a0a5abee57.jpg",
    "https://i.pinimg.com/1200x/e0/41/21/e04121f16db920f68eb34239e39287e0.jpg",
    "https://i.pinimg.com/736x/bb/20/bb/bb20bbf129a883a3c562067c96a2a2a4.jpg"
];

let s = "";

for (let i = 1; i <= 55; i++) {
    let r = Math.floor(Math.random() * arr.length);

    s += `<div class="card">
            <img src="${arr[r]}" alt="">
          </div>`;
}

main.innerHTML = s;


let main = document.getElementById("main");
let crsr = document.getElementById("cursor");

main.addEventListener("mousemove", function(dets){

    crsr.style.left = dets.x + "px";
    crsr.style.top = dets.y + "px";

});