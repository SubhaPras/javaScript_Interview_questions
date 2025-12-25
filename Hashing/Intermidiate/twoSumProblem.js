const findTwoSum = (arr, target) => {
  let map = new Map

  for(let i = 0; i < arr.length; i++){
    let num = target-arr[i]
    if(map.has(num)){
      return [i, map.get(num)]
    }else {
      map.set(arr[i], i)
    }
  }
  return false

};

console.log(findTwoSum([2,6,7, 7, 11, 15], 9)); 
console.log(findTwoSum([3, 3, 4], 6));       // ✅ [0, 1]
