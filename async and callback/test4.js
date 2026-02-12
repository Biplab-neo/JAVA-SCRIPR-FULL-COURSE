
const heading1 = document.querySelector(".heading1");
const heading2 = document.querySelector(".heading2");
const heading3 = document.querySelector(".heading3");
const heading4 = document.querySelector(".heading4");
const heading5 = document.querySelector(".heading5");
const heading6 = document.querySelector(".heading6");
const heading7 = document.querySelector(".heading7");


change = ((element, text, color, time, okCallback , failureCallback) => {
    setTimeout(() => {
        if (element) {
            element.textContent = text;
            element.style.color = color;
            if (okCallback) {
                okCallback();
            }
        } else {
            if(failureCallback){
                failureCallback();
            }
        }
    },time)

    
})


//pyramid of doom

change(heading1, "one", "green", 2000, () => {

    change(heading2, "two", "yellow", 2000, () => {

        change(heading3, "three", "red", 2000, () => {

            change(heading4, "four", "blue", 2000, () => {

                change(heading5, "five", "cyan", 2000, () => {

                    change(heading6, "six", "purple", 2000, () => {

                        change(heading7, "seven", "brown", 2000, () => {
                            console.log("done")
                        }, () => {
                            console.log("your code dosenot exist")
                        })
                    }, () => {
                        console.log("your code dosenot exist")
                    })
                }, () => {
                    console.log("your code dosenot exist")
                })
            }, () => {
                console.log("your code dosenot exist")
            })
        }, () => {
            console.log("your code dosenot exist")
        })
    }, () => {
        console.log("your code dosenot exist")
    })
}, () => {
    console.log("your code dosenot exist")
})