const subarrayWithZeroSum = (arr) => {
    let set = new Set
    let num = 0
    for(let item of arr){
        num+=item;
        if(item == 0 || num == 0 || set.has(num)){
            return true
        }else {
            set.add(num)
        }
    }

    return false
};

console.log(subarrayWithZeroSum([4, 2, -3, 1, 6])); // ✅ true
console.log(subarrayWithZeroSum([1, 2, 3]));        // ❌ false
console.log(subarrayWithZeroSum([1, -1]));          // ✅ true
