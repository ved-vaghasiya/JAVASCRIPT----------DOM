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

let cont =document.getElementById("cont")
cont.style.height="200px"
cont.style.width="200px"
cont.style.backgroundColor="Red"
cont.style.color="White"

console.log(cont)
let h=document.getElementById("h")
let btn=document.getElementById("btn")
btn.addEventListener("click",changefunc)
function changefunc(){
    btn.style.backgroundColor="green"
    h.style.backgroundColor="blue"
    

}
