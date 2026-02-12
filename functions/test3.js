// function inside function

// example 

result = () => {

    const cal = (val1,val2) => {
        return val1+val2
    }
    

   const newcal = (val1,val2) => {
    return val1*val1+2*val1*val2+val2*val2
   }
   
   console.log("my story")
   console.log(newcal(1,2,3));
   console.log( cal(1,2));
}

result();
