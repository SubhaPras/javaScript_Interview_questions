const findDuplicate = (arr) => {
    let set = new Set

    for (let item of arr) {
        if (set.has(item)) { 
            return true 
        }else {
            set.add(item)
        }
    }

    return false
}

console.log(findDuplicate([1, 2, 4, 1, 5]));
