// Problem:
// Given a sorted array of integers nums and an integer target, find the indices of the two numbers that add up to the target.


const twoPointer = (arr, target) => {
    let left = 0;
    let right = arr.length - 1;
    while (left < right) {
        let sum = arr[left] + arr[right]
        if (sum === target) {
            return [left, right]
        } else if (sum < target) {
            left++
        } else {
            right--
        }
    }
}

// console.log(twoPointer([1, 2, 3, 4,5, 6,7,8], 6));



const threeSum = (arr, target) => {
   arr.sort((a, b) => a - b)
   let result = []
   for (let i = 0; i < arr.length-2; i++){
    if(i > 0 && arr[i] === arr[i-1]) continue;
    let left = i+1;
    let right = arr.length-1;
    while(left < right){
        let sum = arr[i] + arr[left] + arr[right]
        if(sum === target){
            result.push([arr[i], arr[left], arr[right]])
            left++
            right--

            while(arr[left] === arr[left-1]) left++;
            while(arr[right] === arr[right+1]) right--;
        }else if(sum < target){
            left++
        }else {
            right--
        }
    }
   }
   return result
  };
  
  console.log(threeSum([-3, 0, 1, 2, -1, 1, -2], 0));
