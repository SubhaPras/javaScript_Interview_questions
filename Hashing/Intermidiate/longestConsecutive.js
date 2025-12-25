const longestConsecutive = (arr) => {
    let set = new Set(arr)
    let longest = 0
    for(let item of set){
        if(!set.has(item-1)){
            let count = 1
            let current = item
            while(set.has(current+1)){
                current+=1
                count+=1
            }
            longest = Math.max(longest, count)
        }
    }

    return longest
}

console.log(longestConsecutive([100, 4, 200, 1, 3, 2]));
