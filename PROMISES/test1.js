// function returning promises

function juicepromise(){
    const fruit = ["banana","apple","lemon","tangarine"]

    return new Promise((resolve,reject)=>{  
        if(fruit.includes("apple")&& fruit.includes("lemon")&& fruit.includes("tangarine")){   
            resolve(value = ["mixjuice"])  
        }else{
           reject("cant make it");
        }
    
    }) 
}

juicepromise().then(
    
    (mymixjuice) => {
        console.log("lets drink", mymixjuice)
    },

).catch((error)=>{
    console.log("error")
})
