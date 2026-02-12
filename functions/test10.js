// ***callback function***

// a callback function is a function passed as an argument to another


function myfunk2(t){
    
    console.log("hello world");
    console.log(`my name is ${t}`) 
}


function myfunk1(callback){
    callback("bips");
    console.log("biplab");

}

myfunk1(myfunk2);  // this is callback function

