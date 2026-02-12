// promise and set timeout
// resolve and reject promise after 2 seconds

function mypromise(){
    return new Promise((resolve,reject)=>{
        const value = ["b","t","c"]
        setTimeout(()=>{
            if(value.includes("b")&& value.includes("t")){
                resolve();
            }else{
                reject();
            }
        },5000)
    })
}
    

mypromise().then(() => { console.log("code is resolved") }).catch(() => { console.log("code is error") })