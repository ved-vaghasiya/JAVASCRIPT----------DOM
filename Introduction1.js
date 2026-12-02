
// let btn = document.getElementById("btn");

// btn.addEventListener("keyup", key);

// let changebtn = document.getElementById("changebtn");

// btn.addEventListener("mouseover", key);

// function key(a) {
//     if(a.key=="Enter"){
//          console.log("in function ");

//     let a = Math.floor(Math.random() * 256);
//     let b = Math.floor(Math.random() * 256);
//     let c = Math.floor(Math.random() * 256);

//     document.body.style.backgroundColor = `rgb(${a}, ${b}, ${c})`;
//     }
   
// } 






// let form = document.getElementById("form")
// let nam = document.getElementById("name")
// let nam2 = document.getElementById("name1")
// let age = document.getElementById("age")
// let cont = document.getElementById("cont")

// form.addEventListener("submit", submitted)

// function submitted(t) {
//     t.preventDefault()

//     let b = nam2.value
//     let a = age.value
//     let n = nam.value

//     cont.innerHTML = `<p>Welcome ${n}! ${b} ... Your age is ${a}</p>`
// }



let inp = document.getElementById("inp");

inp.addEventListener("input", handleInput);

let cont = document.getElementById("cont");

function handleInput(e) {
    console.log(e.target.value);
    cont.innerHTML = `<p>${e.target.value}</p>`;
}
console.log(inp)

