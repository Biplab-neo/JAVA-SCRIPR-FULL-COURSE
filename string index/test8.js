// else if oparator

let tempIndegree = 56

if (tempIndegree < 0){
    console.log("extremly cold outside")    
}
else if(tempIndegree < 10){
    console.log("cold outside")    
}
else if(tempIndegree < 25){                // js enginge will chek this conditions if that conditions doesnt match then
    console.log("hot outside")              //                                       |
}
else if(tempIndegree < 45){
    console.log("call emergency")
}
else{
    console.log("habibi")                   // this condition will work or and close
}