const findMinMax = (arr) => {
    let min = arr[0]
    let max = arr[0]

    for(let i = 0; i < arr.length; i++){
        if(arr[i]< min){
            min = arr[i]
        } else if (arr[i] > max){
            max = arr[i]
        }
    }

    return [min, max];
}

console.log(findMinMax([1,2,3,4,0,5,6,7,8,8]));
