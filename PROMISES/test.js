// promises

const fruit = ["banana","apple","lemon","tangarine"]

const fruitpromise = new Promise((resolve,reject)=>{     // here resolve and reject are function
    if(fruit.includes("apple")&& fruit.includes("lemon")&& fruit.includes("tangarine")){   
        resolve(value = "mixjuice")  // wecan pass anything in there like object , array , string etc
    }else{
       reject("cant make it");
    }

})


// produce 


// consume
// we have to consume more rathar than producing in javascript

fruitpromise.then(
    // it will pass the resolve value 
    (mymixjuice) => {
        console.log("lets drink", mymixjuice)
    },
    // this will pass the reject value
    // (error) => {
    //     console.log("error")
    // })
).catch((error)=>{
    console.log("error")
})

