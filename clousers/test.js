// clousers
// function can return functions

// function myfunk(){
//     function  newfunck(fw,sw){
//         console.log(fw,sw)
//     }
//     return newfunck;
// }
// myfunk();
// const newans = myfunk("biplab","biswas");
// console.log(newans);

// function myfunk(fw,sw){
//         function  newfunck(){
//             console.log(fw,sw)
//         }
//         return newfunck;
//     }
    
//     const newans = myfunk("biplab","biswas");
//     console.log(newans);
//     newans();

function myfunck(){
    function boo(){
        console.log("biplab")
    }
  return boo();
}

const h = myfunck(9);
console.log(h);


    

