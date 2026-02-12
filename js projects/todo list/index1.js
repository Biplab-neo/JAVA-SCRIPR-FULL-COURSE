const input = document.querySelector(".container .search input")
const text = document.querySelector(".container .submit")
const form = document.querySelector("form")
const add = document.querySelector(".container .search .add")
const remove = document.querySelector(".search .delete")



let count = 0;
// let removediv = document.querySelector("form div");

// removediv = ++count;
// console.log(removediv);

add.addEventListener("click",(e) =>{
    e.preventDefault();
    render();
});




render = () => {
       if (input.value == "") {
        alert("PLEASE FILL THE TEXT")
        input.value = "" ;
    }else{

        let newdiv = document.createElement("div")
        newdiv.innerHTML = `${input.value}<div class="bt"><button class="ok">add</button><button class="del">delete</button></div>`
        newdiv.classList.add("submit2");
        localStorage.setItem("name",newdiv);
        text.append(newdiv);
        input.value = "";
        let del = newdiv.querySelector(".del");

        del.addEventListener("click", (e) => {
            e.preventDefault();
            newdiv.remove();

        })

        let ok = newdiv.querySelector(".ok");

        ok.addEventListener("click", (e) => {
            e.preventDefault();
            newdiv.style.color = "red";

        })

        remove.addEventListener("click", (e) => {
            e.preventDefault();
            newdiv.remove();
        })

    }

}



 

























// // add.addEventListener("click",()=>{
// //     
// //     
// // })



