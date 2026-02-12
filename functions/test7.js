// defult parameters

// function myNum(val1,val2){
//     if(typeof val2 === undefined){
//         val2 = 0
//     }
//     return val1+val2               // this is an old method
// }

// const newnum = myNum(1,2)
// console.log(newnum)

// new method with default parameters

function myNum(val1,val2=0){
    return val1+val2        
}

const newnum = myNum(1);
console.log(newnum);      // this is mordern default method


