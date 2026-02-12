

const grandparent = document.querySelector(".grandparent")
const parent = document.querySelector(".parent")
const child = document.querySelector(".child")


// event bubling

// // child.addEventListener("click", ()=>{
// //     console.log("clicked3");
// // })
// // parent.addEventListener("click", ()=>{
// //     console.log("clicked2");
// // })
// grandparent.addEventListener("click", ()=>{
//     console.log("clicked1");
// })


// enent delegation

// grandparent.addEventListener("click", ()=>{
//          console.log("clicked1")
//  })  // even if we add evenlistner to parent element but event will capture on child element also

grandparent.addEventListener("click",(e)=>{
    console.log(e.target)
})
    

