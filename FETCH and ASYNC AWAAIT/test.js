// fetch
const URL = "https://jsonplaceholder.typicode.com/posts"

fetch(URL)
    .then(response => {    // response return promises
        if(response.ok){
        return response.json();  // resolve  
        }else{
            throw new error("something went wrong") // reject
        }
    })
    .then(data => {
        console.log(data);
    })
    .catch(error=>{
        console.log(error);
    })


