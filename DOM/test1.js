// using for loop

// in array like object we have length property

const footer = document.querySelectorAll(".eng");
// console.log(footer);

const newfooter = Array.from(footer);  // thats how we convert objrct into a array like object


for(let foot of newfooter){
    foot.style.backgroundColor = "blue"
}


// inner html



