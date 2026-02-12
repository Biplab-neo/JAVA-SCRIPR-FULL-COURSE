// set interval

// setInterval(()=>{
//     console.log(Math.random())
// }, 2000);

const body = document.body

const button = document.querySelector(".stop");
const start =  document.querySelector(".start");


start.addEventListener("click",()=>{

const randomcolor = setInterval(() => {
    const red = Math.floor(Math.random()*126);
    const green = Math.floor(Math.random()*126);
    const yellow = Math.floor(Math.random()*126);
    const rgb = `rgb(${red},${green},${yellow})`
    body.style.background = rgb;
}, 500);


button.addEventListener("click",()=>{
    clearInterval(randomcolor);
})

})

