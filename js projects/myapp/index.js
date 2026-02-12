

console.log("hello world")

let div = document.querySelector("div");

const add = document.querySelector("button")
const less = document.querySelector(".less")

let count = 0;
let value = 100;

// less.disabled = true;



addcart = () =>{

    count++
    div.innerText = `${value*count}`

    if(div.innerText >= 1000){
        add.disabled = true;
    };

    if(div.innerText < 100){
        less.disabled = false;
    }

   
    
};

lesscart = () =>{

    count--
    div.innerText = `${value*count}`

    if(div.innerText <= 0){
        less.disabled = true;
    };

    if(div.innerText < 100){
        add.disabled = false;
    }

}


add.addEventListener("click",()=>{
    addcart();
 
});

less.addEventListener("click",()=>{
    lesscart();
})





