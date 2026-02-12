

const todoform = document.querySelector(".container .search")
const todoinput = document.querySelector(".container .search input[type='text']");
const todolist = document.querySelector(".container .submit");
console.log(todoform);

todoform.addEventListener("submit", (e)=>{
    e.preventDefault();
    const newtodotext = todoinput.value; 
    const newdiv = document.createElement("div"); 
    const newdivInnerHtml = ` <span>${newtodotext}</span>
            <div class="btn-group">
                <button class = "tododone">done</button>
                <button class = "todoremove">remove</button>
            </div>
           `
            newdiv.innerHTML = newdivInnerHtml;
            todolist.append(newdiv);
    todoinput.value = "";  
})

// todolist.addEventListener("click",(e)=>{
//     if(e.target.classList.contains("todoremove")){
//         console.log("yo wanna remove")
//     };
// })
// todolist.addEventListener("click",(e)=>{
//     if(e.target.classList.contains("tododone")){
//         const newlidiv = e.target.parentNode.previousElementSibling;
//         containerspan.style.textDecoration = "line-through"; 
//     };
// })








 
