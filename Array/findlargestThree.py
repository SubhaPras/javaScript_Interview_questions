def find_largest_three(arr) :
    first = 0
    second = 0
    third = 0
    for i in arr:
        if(i > first):
            first,second,third = i,first,second
        elif(i > second):
            second, third = i, third
        elif (i > third):
            third = i

    return first, second, third

print(find_largest_three([1,2,3,6,4,2,8,9,-1]))