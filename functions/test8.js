// rest parameters

function  total(val,val1,...val3){
    console.log(val);
    console.log(val1);
    console.log(val3);
}
total(1,2,3,4,5,6,7,8)    // with this parameters we can declear rest of the parameters thats why its call rest parameters

function all(...numbers){
    let total = 0 ;
    for(let number of numbers){
        total = total+number
    }
    return  total
    
}

console.log(all(1,2,3,4))




