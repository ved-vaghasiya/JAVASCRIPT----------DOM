//11
let btn1=document.getElementById("btn1")
let para1=document.getElementById("para1")

btn1.addEventListener("click",change)
function change(){
    para1.innerHTML="button is clicked"
}


//12
let btn2=document.getElementById("btn2")
let para2=document.getElementById("para2")

btn2.addEventListener("click",changed)
function changed(){
   para2.innerHTML="new title updated"}

//13
let btn3=document.getElementById("btn3")
let para3=document.getElementById("para3")

btn3.addEventListener("click",abc)
function abc(){
    para3.innerHTML= "Content loaded sucessfully"
}


//14
let btn4=document.getElementById("btn4")
let para4=document.getElementById("para4")
let para5=document.getElementById("para5")

btn4.addEventListener("click",changePara)
function changePara(){
    para5.innerHTML="Lorem ipsum dolor sit amet consectetu"
}

//15

let btn5=document.getElementById("btn5")
let para6=document.getElementById("para6")

btn5.addEventListener("click",changeText)
function changeText(){
   para6.innerHTML="Process completed"

}


//16

let para7 = document.getElementById("para7");
let btn6 = document.getElementById("btn6");

btn6.addEventListener("click",newStyle)
function newStyle(){
    para7.style.backgroundColor="yellow"
    para7.style.color="red"
    
}

//17...
let box=document.getElementById("box")
let btn7 =document.getElementById("btn7")

btn7.addEventListener("click",q17)

function q17 (){
    box.style.height="50px"
    box.style.width="50px"
    box.style.border="3px solid green"
    box.style.backgroundColor = "red";
}


//18

let btn8=document.getElementById("btn8")
let para8=document.getElementById("para8")

btn8.addEventListener("click",q18)

function q18(){
    para8.style.fontFamily="Courier New"
}

//19

let btn9=document.getElementById("btn9")
let box2=document.getElementById("box2")

btn9.addEventListener("click",q19)
function q19(){
    box2.style.height="50px"
    box2.style.width="50px"
    box2.style.border="3px solid green"
    box2.style.backgroundColor = "red";
    box2.style.boxShadow="50px"
    box2.style.boxShadow = "5px 5px 10px gray";
}

//21
let btn10 = document.getElementById("btn10");
let box3 = document.getElementById("box3");

btn10.addEventListener("click", q20);

function q20() {

    box3.style.height = "150px";
    box3.style.width = "150px";
    box3.style.border = "3px solid green";
    box3.style.boxShadow = "5px 5px 10px gray";

    if (box3.innerHTML === "Locked") {
        box3.innerHTML = "Unlocked";
        box3.style.backgroundColor = "lightgreen";
    }
    else {
        box3.innerHTML = "Locked";
        box3.style.backgroundColor = "red";
    }
}



//20

let btn11=document.getElementById("btn11")

btn11.addEventListener("click",q20)

function q20(){
    btn11.style.backgroundColor="pink"
}


//22

let btn12=document.getElementById("btn12")
let para9=document.getElementById("para9")
btn12.addEventListener("click",q22)

function q22(){
    if (para9.innerHTML=="show"){
        para9.innerHTML="Hide"
        para9.style.backgroundColor="blue"
    }
    else{
        para9.innerHTML="show"
        para9.style.backgroundColor="orange" 
    }
}

//23
let box4 = document.getElementById("box4");
let btn13 = document.getElementById("btn13");

btn13.addEventListener("click", q23);

function q23() {
    if (box4.innerHTML == "Success!") {
        box4.innerHTML = "Error!";
        box4.style.backgroundColor = "red";
        box4.style.color = "white";
    }
    else {
        box4.innerHTML = "Success!";
        box4.style.backgroundColor = "green";
        box4.style.color = "white";
    }
}



//24




let box5 = document.getElementById("box5");
let btn14 = document.getElementById("btn14");

btn14.addEventListener("click", q24);

function q24() {
    if (box5.innerHTML == "online") {
        box5.innerHTML = "oflline";
        box5.style.backgroundColor = "gray";
        box5.style.color = "white";
    }
    else {
        box5.innerHTML = "online";
        box5.style.backgroundColor = "green";
        box5.style.color = "white";
    }
}


//25


let box6 = document.getElementById("box6");
let para10 = document.getElementById("para10");
let btn15 = document.getElementById("btn15");

btn15.addEventListener("click", q25);

function q25() {
    if (para10.style.color == "white") {
        para10.style.color = "black";
        box6.style.backgroundColor = "white";
    }
    else {
        para10.style.color = "white";
        box6.style.backgroundColor = "black";
    }
}


//26


let input1 = document.getElementById("input1");
let para11 = document.getElementById("para11");

input1.addEventListener("input", q26);

function q26() {
    let count = input1.value.length;

    para11.innerHTML = "Characters: " + count;

    if (count > 35) {
        para11.style.color = "red";
    }
    else {
        para11.style.color = "black";
    }
}

let textarea1 = document.getElementById("textarea1");
let para12 = document.getElementById("para12");

textarea1.addEventListener("input", q27);

function q27() {
    let remaining = 80 - textarea1.value.length;

    para12.innerHTML = "Characters remaining: " + remaining;

    if (remaining < 15) {
        para12.style.color = "red";
    }
    else {
        para12.style.color = "black";
    }
}


//28


let input2 = document.getElementById("input2");
let para13 = document.getElementById("para13");

input2.addEventListener("input", q28);

function q28() {
    let count = input2.value.length;

    para13.innerHTML = "Characters: " + count;

    if (count >= 25) {
        input2.style.border = "2px solid orange";
    }
    else {
        input2.style.border = "2px solid black";
    }
}

//29


let input3 = document.getElementById("input3");
let para14 = document.getElementById("para14");

input3.addEventListener("input", q29);

function q29() {
    let count = input3.value.length;

    if (count >= 8) {
        para14.innerHTML = "Valid password";
        para14.style.color = "green";
    } 
    else {
        para14.innerHTML = "Invalid password";
        para14.style.color = "red";
    }
}
//30..

let l = document.getElementById("message1");
let m = document.getElementById("btn16");
let n = document.getElementById("btn17");
let o = document.getElementById("btn18");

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