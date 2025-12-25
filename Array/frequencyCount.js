const frequencyCount = (arr) => {
    let count = {}
    for(let item of arr){
        if(! count[item]){
            count[item] = 1
        }else {
            count[item]+=1
        }
    }
    return count
}

// console.log(frequencyCount([1,2,3,1,2,1,4,5,6,6,7]));


const checkAnagram = (str1, str2) => {
    if(str1.length !== str2.length) return false;
    let freq = {} 
    for(let item of str1){
        if(!freq[item]){
            freq[item] = 1
        }else {
            freq[item]+=1
        }
    }
    for(let item of str2){
        if(!freq[item]) return false
        freq[item]-=1
    }

    return true
}

// console.log(checkAnagram('silent', 'listen'));

const findMostfrequentElement = (arr) => {
    let freq = {}
    let count = 0
    let mostFrequent = null

    for(item of arr) {
        freq[item] = (freq[item] || 0) +1
    }

    for(item of arr){
        if(freq[item] > count){
            count = freq[item]
            mostFrequent = item
        }
    }

    return mostFrequent

}

// console.log(findMostfrequentElement([1,2,3,1,1,4,4,4,4,4,4,3,2,1,1]));


const findFirstNonRepeatingChar = (arr) => {
    let obj = {}
    for(let item of arr) {
        if(!obj[item]){
            obj[item] = 1
        }else {
            obj[item]+=1
        }
    }

    for(let item of arr){
        if(obj[item] == 1){
            return item
        }
    }
}

// console.log(findFirstNonRepeatingChar("aabbcdde"));





