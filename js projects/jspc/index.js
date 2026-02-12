
console.log("hello")

const box = document.querySelector(".box");
const button = document.querySelector(".plus")
const button2 = document.querySelector(".minus")


const url = "https://v2.jokeapi.dev/joke/Any?type=single";

let jokes = [];

let length = -1;


let getjoke = () => {
    fetch(url)
    .then((response)=>{return response.json()})
    .then((data)=>{
        box.innerHTML = `${data.joke}`
        
    })
    
};

console.log(jokes.length);

button.addEventListener("click",()=>{
    
    getjoke();


})






