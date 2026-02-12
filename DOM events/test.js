// into to events
// click

//1. mouse events

// const button = document.querySelector(".container .box1 .button1")
// console.dir(button);
// button.onclick = function(){
//     console.log("hurrayyyyy")  //this is not the correct way
// }

// method(add event listner)

const button = document.querySelector(".container .box1 .button1")

// function clickme(){
//     console.log("hurrayyyy")  // this is for the understanding purpose
// }

// button.addEventListener("click",function clickme(){
//     console.log("hurrayyyy")
// })                                                        //this is the correct way
// arrow function

button.addEventListener("click", ()=>{
    console.log("hi")
})


