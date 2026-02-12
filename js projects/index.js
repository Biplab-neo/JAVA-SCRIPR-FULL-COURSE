const add = document.querySelector(".increase");
const int = document.querySelector("div");
const del = document.querySelector(".decrease");

console.log(add);
console.log(int);
console.log(del);

let count = 0;


increase = () =>{
    int.innerText = ++count;
    if(count >= 10){
        add.disabled = true;
    }if(count > 0 ){
        del.disabled = false;
    }
}

decrease = () =>{
    int.innerText = --count;
    if(count <= 0){
        del.disabled = true;
    }if(count < 10){
        add.disabled = false;
    }
}

add.addEventListener("click",(e)=>{
    increase();
   
})

del.addEventListener("click",()=>{
  decrease();
})

