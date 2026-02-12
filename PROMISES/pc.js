const elements = document.querySelectorAll("h1")
const h1 = document.querySelector(".heading1");


colorchange = ()=>{
    
    h1.style.color = "green"
}

const change = colorchange;

h1.addEventListener("click",()=>{
    elements.forEach((x)=>{
        x.style.color = "green"
    })
});

// elements.forEach((c)=>{
//     change();
// })






