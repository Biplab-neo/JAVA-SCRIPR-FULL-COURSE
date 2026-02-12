// aync wait

const URL = "https://jsonplaceholder.typicode.com/posts"

async function getpost(){       // async alwyas return function

}

fetch(URL)
    .then(response => {
        return response.json();
    })
    .then(data =>{
        console.log(data);
    })