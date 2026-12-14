
// 1
let a = document.getElementById("btn");
let b = document.getElementById("para");

a.onclick = function () {
    b.innerHTML = "Hello! the paragraph text has been changed";
};


// 2
let c = document.getElementById("btn-1");

c.onclick = function () {
    c.style.backgroundColor = "Blue";
    c.style.color = "white";
};


// 3
let d = document.getElementById("btn-2");

d.addEventListener("mouseover", fun);

function fun() {
    d.style.backgroundColor = "orange";
    d.style.color = "white";
}


// 4
let f = document.getElementById("btn-3");
let g = document.getElementById("btn--4");
let h = document.getElementById("para1");

let count = 0;

f.addEventListener("click", nirmal);

function nirmal() {
    count++;
    h.innerHTML = count;

    if (count > 40) {
        h.style.color = "red";
    }
}

g.addEventListener("click", rathod);

function rathod() {
    count--;
    h.innerHTML = count;

    if (count < 40) {
        h.style.color = "green";
    }
}


// 5
let i = document.getElementById("btn-5");
let j = document.getElementById("message");

i.addEventListener("click", changeName);

function changeName() {
    j.innerHTML = "Thank you for the submission";
}


// 6
let k = document.getElementById("btn-6");

k.addEventListener("keydown", colorChange);

function colorChange(event) {
    if (event.code === "Space") {
        let color = "#" + Math.floor(Math.random() * 16777215).toString(16);

        k.style.backgroundColor = color;
    }
}


// 7
let l = document.getElementById("message1");
let m = document.getElementById("btn-7");
let n = document.getElementById("btn-8");
let o = document.getElementById("btn-9");

let counter = 0;

m.addEventListener("click", changeNum);

function changeNum() {
    counter++;
    l.innerHTML = counter;

    if (counter > 0) {
        l.style.color = "green";
    }
}

n.addEventListener("click", Change);

function Change() {
    counter--;
    l.innerHTML = counter;

    if (counter < 0) {
        l.style.color = "red";
    }
}

o.addEventListener("click", function () {
    counter = 0;
    l.innerHTML = counter;
    l.style.color = "black";
});


// 8
let p = document.getElementById("btn-10");
let q = document.getElementById("para2");

p.style.backgroundColor = "white";
p.style.color = "black";

p.addEventListener("click", changeBack);
q.addEventListener("click", changeBack);

function changeBack() {
    if (document.body.style.backgroundColor == "black") {
        document.body.style.backgroundColor = "white";
        document.body.style.color = "black";
        q.innerHTML = "Light Mode Activated";
    }
    else {
        document.body.style.backgroundColor = "black";
        document.body.style.color = "white";
        q.innerHTML = "Dark Mode Activated";
    }
}



//9
let arr=[
    {
        quote:"My enimes are many , my equals are none",
        author:"Napolean"
    },

    {
        quote:"Dream, dream, dream. Dreams transform into thoughts and thoughts result in action.",
        author:"DR APJ Abdul Kalam"
    },

    {
        quote:"We suffer more often in imagination than in reality.",
        author:"Seneca"
    },
    {
        quote:"We see things not as they are, but as we are",
        author:"Anaïs Nin"
    },

    {
        quote:"You are not a drop in the ocean. You are the entire ocean in a drop.",

        author:"Rumi"
    }

        

 ]



let s=document.getElementById("para2")
let r=document.getElementById("btn-11")
let t=document.getElementById("para3")
r.addEventListener("click",randomQuote)

function randomQuote(){
    let ind=Math.floor(Math.random()*arr.length)
    s.innerHTML=`<p> quotes:${arr[ind].quote}`
    t.innerHTML=`<p> author:${arr[ind].author}`
}



const div = document.createElement("div");




//10

var taskInput = document.getElementById("taskInput");
var addBtn = document.getElementById("addBtn");
var todoList = document.getElementById("todoList");

addBtn.addEventListener("click", function () {
    var taskText = taskInput.value;

    if (taskText !== "") {
        var li = document.createElement("li");
        li.textContent = taskText + " ";

        var delBtn = document.createElement("button");
        delBtn.textContent = "Delete";
        delBtn.addEventListener("click", function () {
            li.remove();
        });

        li.appendChild(delBtn);
        todoList.appendChild(li);
        taskInput.value = "";
    }
});