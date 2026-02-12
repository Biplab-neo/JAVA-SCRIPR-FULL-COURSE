// reduce method in java script

const numbers = [1,2,3,4,5,6,]

const total = numbers.reduce((accumulator,currentvalue)=>{
    return accumulator+currentvalue;

},200);  // we can add initial value in java-script (output will be 221)

console.log(total);

// how reduce method work

// accumulator   currentvalue  return
//      1             2           3
//      3             3           6
//      6             4           10        this is the flow chart of reduce method
//      10            5           15
//      15            6           21



// realworld example

const mycart = [
    {item: 1 , gadget: "mobile" , price: 18000},
    {item: 2 , gadget: "laptop" , price: 45000},
    {item: 3 , gadget: "cycle" , price: 8000},
]

const totalammount = mycart.reduce((totalprice, index)=>{
     return totalprice + index.price
},0)

console.log(totalammount);