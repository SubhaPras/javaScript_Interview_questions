const findInterSection = (arr1, arr2) => {
    let result = arr1.filter((e)=> arr2.includes(e))
    return result
}

// console.log(findInterSection([1,2,3,4,5], [3,5,6,7,1]));

const find_Inter_Section = (arr1, arr2) => {
    let result = []
    for(let num of arr1){
        if(arr2.includes(num)){
            result.push(num)
        }
    }
    return result
}

console.log(find_Inter_Section([1,2,3,4,5], [3,5,6,7,1]));

