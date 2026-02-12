const URL = "https://jsonplaceholder.typicode.com/posts"

const xhr = new XMLHttpRequest();

console.log(xhr);

xhr.open("GET",URL);

// xhr.onreadystatechange = function(){
//     if(xhr.readyState === 4){
//         // console.log(typeof xhr.response);
//         const response = xhr.response;
//         const data = JSON.parse(response);
//         console.log(data);
//     }
// }

xhr.onload = function(){
    console.log(xhr.readyState);
    const data = JSON.parse(xhr.response);
    console.log(data);
}









xhr.send();

// HTTP status codes are part of the response sent by a server to indicate the result of a request made by a client. They are categorized into five groups based on their first digit:

// ### 1. **1xx - Informational**  
// These codes indicate that the request was received and is being processed. They are rarely seen by users.
// - **100 Continue**: The request can continue.
// - **101 Switching Protocols**: The server is changing protocols.

// ### 2. **2xx - Success**  
// These codes indicate that the request was successfully received, understood, and accepted.
// - **200 OK**: The request was successful and the server responded with the requested data.
// - **201 Created**: The request was successful, and a new resource was created (often used in POST requests).
// - **204 No Content**: The request was successful, but there is no content to send back.

// ### 3. **3xx - Redirection**  
// These codes indicate that further action is needed to fulfill the request, usually in the form of a redirection.
// - **301 Moved Permanently**: The resource has been permanently moved to a new location.
// - **302 Found**: The resource has temporarily moved to a new location.
// - **304 Not Modified**: The resource has not been modified since the last request.

// ### 4. **4xx - Client Error**  
// These codes indicate that there was an error with the request made by the client.
// - **400 Bad Request**: The server could not understand the request due to malformed syntax.
// - **401 Unauthorized**: Authentication is required and has failed or has not been provided.
// - **403 Forbidden**: The server understood the request, but it refuses to authorize it.
// - **404 Not Found**: The requested resource could not be found on the server.
// - **405 Method Not Allowed**: The request method is not supported for the resource.
// - **429 Too Many Requests**: The client has sent too many requests in a given amount of time.

// ### 5. **5xx - Server Error**  
// These codes indicate that the server failed to fulfill a valid request.
// - **500 Internal Server Error**: A generic error indicating a problem with the server.
// - **502 Bad Gateway**: The server received an invalid response from the upstream server.
// - **503 Service Unavailable**: The server is currently unavailable (overloaded or down for maintenance).
// - **504 Gateway Timeout**: The server did not receive a timely response from the upstream server.

// These codes help both clients and servers understand the status of requests and are essential for debugging and maintaining web applications.