// lexical scope

const myvalue = "value1"
console.log(myvalue)

function app(){
    const func1 = () => {
        console.log("tree")
    }
    
    const func2 = () => {
    //    const myvalue = "value2"
       console.log(myvalue)
    }

    func1()
    func2()   // in this case function output will be "value1" because in java script if program cant find the value in any scope it will find it in outer scope means global scope

}
app();