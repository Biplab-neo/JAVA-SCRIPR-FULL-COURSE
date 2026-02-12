//  nested if else

let winnigAnswer = 21
let userguess = prompt("guess the number")  //prompt values are always in string we have to convert it before action
userguess = Number(userguess)          // there are some kind of methods how we can convert data
                                            // userguess = Number(userguess)
                                            // add + before to convert into number
                                            // add "" before to covert into string   
if(userguess === winnigAnswer){
    console.log("correct")
}
else{
    if(userguess < winnigAnswer){            //condition stated in else 
        console.log("too low")}
    else{
        console.log("too high")
    }

}        
