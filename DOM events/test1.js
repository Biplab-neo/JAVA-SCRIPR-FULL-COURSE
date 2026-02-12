// this keyword

const button = document.querySelector(".container .box1 .button1")

// button.addEventListener("click",function (){
//     console.log(this)
// })

button.addEventListener("click",()=>{
    console.log(this)
})

// differnce output will happened in this case

//Conclusion:

// Normal function: this refers to the element that triggered the event.
// Arrow function: this refers to the surrounding scope (lexical scoping), not the element that triggered the event.

