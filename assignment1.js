//1
// let a=document.getElementById("btn")

// let b=document.getElementById("para")

// a.onclick=function(){
//     b.innerHTML="Hello! the paragraph text has been chenged"
// }


//2

// let c=document.getElementById("btn-1")

// c.onclick=function(){
//     c.style.backgroundColor="Blue"
//     c.style.color="white"
// }


//3

// let d=document.getElementById("btn-2")
// let e=document.getElementById("heading")
// d.onclick=function(){
//     e.innerHTML="2026-30"
//     d.style.backgroundColor="Orange"
//     d.style.color="White"
// }



//4


// let f = document.getElementById("btn-3");
// let g = document.getElementById("btn--4");
// let h = document.getElementById("para1");
// let count = 0
// f.addEventListener("click", nirmal)
// function nirmal() {
//     count++
//     h.innerHTML = count

//     if (count > 40) {
//         h.style.color = "red"
//     }
// }
// g.addEventListener("click", rathod)
// function rathod() {
//     count--
//     h.innerHTML = count
//     if (count<40){
//         h.style.color="Green"
//     }
// }


//5
// let i = document.getElementById("btn-5")
// let j = document.getElementById("message")

// i.addEventListener("click", changeName)

// function changeName() {
//     j.innerHTML = "Thank you for the submission"
// }

//6..
// let k = document.getElementById("btn-6");

// k.addEventListener("keydown", colorChange);

// function colorChange(event) {
//     if (event.code === "Space") {
//         let color = "#" + Math.floor(Math.random() * 16777215).toString(16);

//         k.style.backgroundColor = color;
//     }
// }


//7..
// let l=document.getElementById("message1")
// let m=document.getElementById("btn-7")
// let n=document.getElementById("btn-8")
// let o=document.getElementById("btn-9")
// let count=0
// m.addEventListener("click",changeNum)
// function changeNum (){
//     count++
//     l.innerHTML=count
//     if(count>0){
//         l.style.color="green"
//     }

// }
// n.addEventListener("click",changenum)
// function changenum(){
//     count--
//     l.innerHTML=count
//     if(count<0){
//         l.style.color="red"
//     }
// }

// o.addEventListener("click",reset)
// function reset(){
//     l.innerHTML="0"
//     // l.style.color="black"
// }
let p = document.getElementById("btn-10")

p.addEventListener("click", changeBack)

function changeBack() {
    if (document.body.style.backgroundColor == "black") {
        document.body.style.backgroundColor = "white"
        document.body.style.color = "black"
        p.innerHTML = "Dark Mode"
    }
    else {
        document.body.style.backgroundColor = "black"
        document.body.style.color = "white"
        p.innerHTML = "Light Mode"
    }
}