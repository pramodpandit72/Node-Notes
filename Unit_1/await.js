function fetchData() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Data fetched Successfully")
        }, 2000)
    })
}

async function getData() {
    console.log("Fetching Data")

    try{
        const result = await fetchData()
        console.log(result)
    }catch (error){
        console.error("Error",error)
    }finally{
        console.log("Promise Completed")
    }
}

getData()