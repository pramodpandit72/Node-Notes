const myPromise = new Promise((resolve, reject) => {
    let success = true;

    if(success){
        resolve("Operation Successfull")
    }else{
        reject("Operation Failed")
    }
})

myPromise
.then((message) => {
    console.log("Then Block",message)
})

.catch((error) => {
    console.log("Catch Block",error)
})

.finally(() => {
    console.log("Promise Completed")
})