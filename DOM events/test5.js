// key press event
// mouse overevent

//keypress event

const body = document.querySelector("body");

body.addEventListener("keypress",(ev)=>{
    console.log(ev.key);
})

//mouse over event

const mainButton = document.querySelector(".container div .button2")

mainButton.addEventListener("mouseover",()=>{
    console.log("go yaaa")
})

// mouse leave event
mainButton.addEventListener("mouseleave",()=>{
    console.log("lost yaaa")
})

