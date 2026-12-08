// let head=document.getElementById("h")
// console.log(head.innerHTML)
// let h3=document.getElementsByClassName("revision")
// console.log(h3[0].innerHTML)
// let a=document.getElementsByClassName("name")
// console.log(a[0].innerHTML)
// console.log(a[1].innerHTML)
// console.log(a[2].innerHTML)
// let b = document.querySelector(".name1");
// console.log(b.innerText);


// let h = document.getElementById("h")
// let btn = document.getElementById("btn")
// let b= document.querySelector("body")

// btn.addEventListener("click", changefunc)

// function changefunc() {
//     h.innerText = "Hello! Welcome to JavaScript"

//     btn.style.backgroundColor = "green"
//     btn.style.color = "white"
//     b.style.backgroundColor="violet"
// }
// b.addEventListener("dblclick",doubleClick)
// function doubleClick(){
//     b.style.backgroundColor="orange "
    
// }


let count = 0;

let ho = document.getElementById("heading");
let addition = document.getElementById("add");
let subtraction = document.getElementById("syb");
let reset = document.getElementById("reset");

// Addition
addition.addEventListener("click", added);

function added() {
    count++;
    ho.innerText = count;
}

// Subtraction
subtraction.addEventListener("click", subtracted);

function subtracted() {
    count--;
    ho.innerText = count;
}

// Reset
reset.addEventListener("click", resetted);

function resetted() {
    count = 0;
    ho.innerText = count;
}

//button
let change=document.getElementById("change")

change.addEventListener("click",changeBackground)
function changeBackground(){
    change.style.backgroundColor="Blue"
    ch
}


