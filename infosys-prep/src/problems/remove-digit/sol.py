number, digit = input().split()       # number is a string of digits (it can be 100 digits long); digit is one character

remove_at = -1                        # the position we will delete; -1 = none chosen yet
for i in range(len(number)):
    if number[i] == digit:
        remove_at = i                 # remember the latest copy of digit (the fallback is the last copy)
        if i + 1 < len(number) and number[i + 1] > digit:
            break                     # a bigger digit moves one position to the left: the best possible removal

print(number[:remove_at] + number[remove_at + 1:])   # everything except position remove_at
