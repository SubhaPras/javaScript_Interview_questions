const checkAnagram = (str1, str2) => {
    if(str1.length !== str2.length) return false;
    let map = new Map
    for(let char of str1){
        map.set(char, (map.get(char) || 0 ) + 1)
    }

    for(let char of str2){
        if(!map.get(char)) return false;
        map.set(char, map.get(char)-1)
    }

    return true
}

console.log(checkAnagram("silent", "listen"));


