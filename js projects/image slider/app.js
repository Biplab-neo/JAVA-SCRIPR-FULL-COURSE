const slide = document.querySelectorAll(".container .slide");

const pre = document.querySelector(".pre");

const next = document.querySelector(".nex");

const container = document.querySelector(".container")


let count = 0;

    nextfunc = ()=>{
        slide.forEach((image)=>{
            image.style.transform = `translateX(-${count*100}%)`
        })
    }


        next.addEventListener("click",()=>{
            count++;
            
            if(count == slide.length){
                count = 0;

            }

            nextfunc();
        })
  



pre.addEventListener("click",()=>{
    count--;
    if(count == -1){
        count = 3;
        
    }
    nextfunc();
})


setInterval(()=>{
    count++
    
    
    if(count == slide.length){
        count = 0
    }

    nextfunc();  
    
    
},8000)

// container.addEventListener("mouseover",(e)=>{
//     slide.classlist.add("hover")
// })

