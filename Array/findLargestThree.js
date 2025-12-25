const findLargestThreeElement = (arr) => {
   let first = 0
   let second = 0
   let third = 0

   for (let num of arr){
    if(num > first){
        [first, second, third] = [num, first, second]
    } else if (num > second){
        [second, third] = [num, first]
    } else if(num > third){
        third = num
    }
   }
   return [first, second, third]
}

console.log(findLargestThreeElement([1,2,6,4,2,7,9]));
