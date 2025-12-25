def move_all_zero(arr):
    position = 0
    for i in range(len(arr)):
        if(arr[i] != 0):
            arr[position] = arr[i]
            position+=1
    while(position < len(arr)):
        arr[position] = 0
        position+=1

    return arr

print(move_all_zero([1,0,2,3,0,9,0,9,0,0,4,2]))