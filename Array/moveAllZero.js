const moveAllZero = (arr) => {
    let zero = arr.filter(num => num ===0)
    let nonZero = arr.filter(num => num !== 0)
    return [...nonZero, ...zero]
}

// console.log(moveAllZero([1,2,0,5,6,4,0,4,9,0,4]));


const move_all_zero = (arr) => {
  let position = 0
  for(let i = 0; i< arr.length; i++){
    if(arr[i] !==0){
        arr[position] = arr[i]
        position+=1
    }
  }
  while(position < arr.length){
    arr[position] = 0
    position+=1
  }
  return arr
}

console.log(move_all_zero([1,2,0,5,6,4,0,4,9,0,4]));