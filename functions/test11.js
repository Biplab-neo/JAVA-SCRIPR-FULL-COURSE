// ***functions returning funcvctions***

function myfunk(){
    
    function x(){
        console.log("biplab")
    }
    return x;
    
}

const value = myfunk();
value();
console.log(typeof value);  // this is function returning function.
