// const URL = "https://jsonplaceholder.typicode.com/posts"

// const xhr = new XMLHttpRequest();

// xhr.open("GET",URL)

// xhr.onload = () => {
//     if(xhr.status >= 200 && xhr.status < 300 ){

//     const data = JSON.parse(xhr.response);
//     console.log(data);
//     }
//     else{
//         console.log("somthing went wrong")
//     }

// }


// xhr.onerror = () =>{
//     console.log("connection failure");
// }


// xhr.send();

// promisifing this


sendrequest = (method,url) =>{
    return new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open(method,url);
        xhr.onload = ()=>{
            if(xhr.status >= 200 && xhr.status < 300 ){

                    const data = JSON.parse(xhr.response);
                    console.log(data);
                    }
                    else{
                        console.log("somthing went wrong")
                    }  
        }  
    })
}





