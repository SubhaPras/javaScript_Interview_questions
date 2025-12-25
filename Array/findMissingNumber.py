def find_missing_number (arr):
    n = len(arr)+1
    sum = n*(n+1)/2
    sumArr = 0
    for num in arr:
        sumArr+=num

    return round(sum-sumArr)

print(find_missing_number([1,2,3,5,6,7,8,9]))