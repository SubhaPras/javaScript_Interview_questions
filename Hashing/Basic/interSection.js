const findInterSection = (arr1, arr2) => {
    let set = new Set(arr1)
    let result = []
    for(let item of arr2){
        if(set.has(item)){
            result.push(item)
        }
    }

    return result
}

console.log(findInterSection([1,2,3,4], [3,4,5,6]));
