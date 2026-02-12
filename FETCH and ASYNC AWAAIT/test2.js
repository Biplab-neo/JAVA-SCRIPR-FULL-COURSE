// async await

const URL = "https://jsonplaceholder.typicode.com/posts"


async function getpost(){
    const response = await fetch(URL);

    if(!response.ok){
        throw new Error("something went wrong")
    }
    // console.log(response);
    const data = await response.json();
    return data;
}



getpost()
    .then((mydata)=>{console.log(mydata)})
    .catch((error)=>{
        console.log("inside catch")
        console.log(error)
    })




// getpost();

// fetch(URL)
//     .then(response  => {response.json()})
//     .then(data =>{console.log(data)});