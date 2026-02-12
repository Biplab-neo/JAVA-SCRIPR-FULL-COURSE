// understand callbacks

// function myfunk(a,b){
//    console.log(a+b);
// }

// myfunk(1,2);

// hello = (a,b)=>{
//   console.log(a+b);
// }
// hello(1,2);


function heaven(a,b,callback){
    console.log(a+b)
    callback()
}

function hell(){
    console.log("hello")
}

function hi(){
    console.log("hi")
}

heaven(4,2,hell);
heaven(2,2,hi);

heaven(2,2, function(){
    console.log("biplab");  // we can add another function as a parameter in callback 
})