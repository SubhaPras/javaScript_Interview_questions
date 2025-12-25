const findMissingNumber = (arr) => {
    let n = arr.length+1
    let total = n*(n+1)/2
    let arrSum = 0
    for( let num of arr){
        arrSum+=num
    }
    let result = total-arrSum
    return result
}


console.log(findMissingNumber([1,2,3,5,6,7,8,9]));
