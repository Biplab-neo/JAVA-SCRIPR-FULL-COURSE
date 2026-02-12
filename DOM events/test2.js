//using loop with event listner

const allbuttons = document.querySelectorAll(".container div button")
console.log(allbuttons);

// for(let button of allbuttons){
//     button.addEventListener("click", function(){
//         console.log(this.textContent)                   // for loop
//     })
// }

allbuttons.forEach(function(button){
    button.addEventListener("click",function(){            // for rach method
        console.log(this.textContent);
    })
})