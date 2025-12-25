const removeDuplicate = (arr) => {
    
    const result = [...new Set(arr)]
    return result
}

// console.log(removeDuplicate([1,1,2,2,3,4,5,6,6,7,7]));


const remove_duplicate = (arr) => {
    let result = []
    for(let i = 0; i < arr.length; i++){
        if( result.length == 0 || arr[i] != result[result.length-1]){
            result.push(arr[i])
        }
    }
    return result
}

console.log(remove_duplicate([1,1,2,2,3,4,5,6,6,7,7]));