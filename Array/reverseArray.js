const reverseArr = (arr) => {
    let revArr = []
    for(let i = arr.length-1; i >=0; i--){
        revArr.push(arr[i])
    }
    return revArr
}

// console.log(reverseArr([9,8,7,6,5,4,3]));


const reverseArray = (arr) => {
    let [left, right] = [0, arr.length-1]
    while(left < right){
        [arr[left], arr[right]] = [arr[right], arr[left]]
        left++;
        right--;
    }
    return arr
    
}

// console.log(reverseArray([9,8,7,6,5,4,3]));


