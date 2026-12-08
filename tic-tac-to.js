let btn=document.getElementsByClassName("btn")
console.log("btn")
let prev=true
for(let i=0;i<btn.length;i++){
    btn[i].addEventListener("click",function(){
        if(prev){
            btn[i].innerHTML="X"
            prev=false;
        }
        else{
            btn[i].innerHTML="0"
            prev =true
        }
    })
}