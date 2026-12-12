let container=document.getElementById("conntainer")
let p=document.getElementById("para")

let h1=document.createElement("h1")

h1.textContent="Welcome To CodingGita"

console.log(h1)

container.insertBefore(h1,p)

h1.style.backgroundColor="Red"
h1.style.color="white"