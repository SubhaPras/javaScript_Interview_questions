const findUnique = (arr) => {
   let unique = 0
   for(let num of arr){
    unique^=num
   }

   return unique
}

console.log(findUnique([10, 14, 10, 16, 14]));



