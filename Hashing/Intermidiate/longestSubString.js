const LongestSubStr = (str) => {
   let set = new Set()
   let left = 0
   let longest = 0

   for(let right = 0; right < str.length; right++){
    while(set.has(str[right])){
        set.delete(str[left])
        left++
    }

    set.add(str[right])
    longest = Math.max(longest, right+left+1)
   }

   return longest
}


console.log(LongestSubStr('badcabcbb'))
