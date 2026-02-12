// object destructing

const music = {
    band1 : "coldplay",
    band2 : "greenday",
    band3 : "linkin park",
    band4 : "maroon 5",
}

// let {band1,band2} = music ; 
// console.log(band1) // output coldplay
// console.log(band2) // output greenday             // thats how we destructure object

// to change variable name

// let {band1 : lead1, band2 : lead2} = music ;

// console.log(lead1) // output coldplay

// destructure using sprade oparator

let {band1 , band2 , ...restband } = music ; 
console.log(restband)  // output { band3: 'linkin park', band4: 'maroon 5' }

 

