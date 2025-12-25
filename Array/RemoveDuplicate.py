def remove_Duplicate(arr):
    result = []
    for num in arr:
        if not result or result[-1] !=num:
            result.append(num)

    return result

print(remove_Duplicate([1,2,2,4,4,5,5,6]))