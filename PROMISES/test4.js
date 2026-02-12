// now we will promisify the old code


const heading1 = document.querySelector(".heading1");
const heading2 = document.querySelector(".heading2");
const heading3 = document.querySelector(".heading3");
const heading4 = document.querySelector(".heading4");
const heading5 = document.querySelector(".heading5");
const heading6 = document.querySelector(".heading6");
const heading7 = document.querySelector(".heading7");


change = ((element, text, color, time) => {

    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            if (element) {
                element.textContent = text;
                element.style.color = color;
                resolve();
            } else {
                reject(alert ("element not found"));
            }
        },time)
    
    })

    
})

// change(heading1,"one","red",2000)

// .then(()=>{
//     return change(heading2,"two","green",2000)
// })
// .then(()=>{
//     return change(heading3,"three","yellow",2000)
// })
// .then(()=>{
//     return change(heading4,"four","purple",2000)
// })
// .then(()=>{
//     return change(heading5,"five","brown",2000)
// })
// .then(()=>{
//     return change(heading6,"six","cyan",2000)
// })
// .then(()=>{
//     return change(heading7,"seven","powderblue",2000)
// })

// wecan define arrow function like this also down here

change(heading1,"one","red",2000)

.then(()=>change(heading2,"two","green",2000))
.then(()=>change(heading3,"three","yellow",2000))
.then(()=>change(heading4,"four","purple",2000))
.then(()=>change(heading5,"five","brown",2000))
.then(()=>change(heading6,"six","cyan",2000))
.then(()=>change(heading7,"seven","powderblue",2000))
.catch((error)=>{
    console.log(error);
});





