// event object

const allbutton = document.querySelectorAll(".container div button")

allbutton.forEach((button)=>{
    button.addEventListener("click",(ev)=>{
        console.log(ev.currentTarget);
    })
})

// now most important properties are (taerget) and (currentTarget)



