const findEquilibriumIndex = (arr) => {
    let totalSum = 0
    let leftSum = 0
    for (let item of arr) {
        totalSum+=item
    }    

    for(let item of arr){
        totalSum-=item
        if(totalSum === leftSum){
            return arr.indexOf(item)
        } else {
            leftSum+=item
        }
    }
    return -1
}

console.log(findEquilibriumIndex([1, 7, 3, 6, 5, 6]));
console.log(findEquilibriumIndex([1, 2, 3]));   