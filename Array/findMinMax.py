def findMinMax(arr):
    min = arr[0]
    max = arr[0]
    for i in range (len(arr)):
        if arr[i] < min:
            min = arr[i]
        elif arr[i] > max:
            max = arr[i]
    
    return min, max

print(findMinMax([1,2,3,1,0,4,5,7]))