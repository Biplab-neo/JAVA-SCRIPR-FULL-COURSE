
console.log("hello")



const box = document.querySelector(".main .container1");
const box2 = document.querySelector(".main .container2");
const box3 = document.querySelector(".main .container3");
const button = document.querySelector(".main .container3 button")

console.log(box);

toogle =() => {

    if(box.style.backgroundColor == "red"){
        box.style.backgroundColor = "black"
    }else{
        box.style.backgroundColor = "red"
    }

    if(box.style.backgroundColor == "black"){
        box2.style.backgroundColor = "yellow"
    }else{
        box2.style.backgroundColor = "white"
    }
}


box.addEventListener("click",()=>{
   toogle();
})


setInterval(()=>{
    box3.style.visibility = "visible"
},1000);


toogle2 = () =>{
    if(box3.style.visibility == "visible"){
        box3.style.visibility = "hidden"
    }else{
        box3.style.visibility = "visible"
    }

}


// box2.addEventListener("click",()=>{
//     toogle2();

// })

button.addEventListener("click",()=>{
    
    
    box3.style.visibility = "hidden"
})







