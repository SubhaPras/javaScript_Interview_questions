const lengthOfLongestSubstring = (str) => {
    let word = ''
    let longest = 0
    for(let char of str){
        if(word.includes(char)){
            word = word.slice(word.indexOf(char)+1)
        }
        word+=char
        longest = Math.max(longest, word.length)
    }
    return longest
  };
  
  console.log(lengthOfLongestSubstring("abcabcbb")); // 3 ✅
  console.log(lengthOfLongestSubstring("pwwkew"));   // 3 ✅
  console.log(lengthOfLongestSubstring("dvdf"));     // 3 ✅
  console.log(lengthOfLongestSubstring("bbbbb"));    // 1 ✅
  


