
function value(){
    const val = (val,val2,val3) => {
         return val+val2+val3
    }
    
    const val2 = (b1,b2,b3=5) =>{
         return b1*b2*b3
    }

      console.log(val(1,2,3))
      console.log(val2(1,1))
}

value()