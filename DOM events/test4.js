// practice with clickevents

const allbuttons = document.querySelectorAll(".container div button")

allbuttons.forEach((button)=>{
    button.addEventListener("click",(ev)=>{
        ev.target.style.backgroundColor = "green"
    })
})