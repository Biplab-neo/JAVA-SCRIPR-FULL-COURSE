

document.querySelectorAll('.accordion-button').forEach(button => {
    button.addEventListener('click', () => {
      const content = button.nextElementSibling;
  
      // Toggle content visibility
      if (content.style.display === 'block') {
        content.style.display = 'none';
      } else {
        content.style.display = 'block';
      }
    });
  });
  





// // const main = document.getElementById("main");
// // console.log(main)

// // const panel = document.querySelectorAll(".panel")

// // panel.forEach(element=>{
// //     element.addEventListener("click",()=>{
// //         let para = document.querySelectorAll(".para")
        
// //         para.forEach(el =>{
// //             el.style.display = "none"
// //             if(el.style.display === "none"){
// //                 el.style.display = "block"
// //             }else{
// //                 el.style.display = "none"
// //             }
// //         })

//         // if(el.style.display == "none"){
//         //     el.style.display = "block"
//         // }else{
//         //     el.style.display = "none"
//         // }
//     })
// })

// main.addEventListener("click",()=>{
//     const a = this.child
// })












// child.forEach(element =>{

   

// //     element.addEventListener("click",()=>{
// //         if(para.style.display == "none"){
// //             para.style.display = "block"
// //         }else{
// //             para.style.display = "none"
// //         }
// //     })

   
// // })




// console.log(child);

// let children = document.createElement("div");
// children.classList.add("newchild");
// children.innerText = "1"



// let children2 = document.createElement("div");
// children2.classList.add("newchild");
// children.innerText = "2"




// child.forEach(element =>{
    
//     element.addEventListener("click",()=>{
        
//     })


// })




// child.forEach(element =>{
//     element.addEventListener("click",()=>{
//         funck = () =>{
//             element.style.color = "red"
//             if(element.style.color == "red"){
//                 element.style.color = "blue"
//             }else{
//                 element.style.color = "red"
//             }
//         }

//        funck();
//     })
// })









