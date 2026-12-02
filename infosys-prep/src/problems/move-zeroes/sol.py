n = int(input())                              # n = how many numbers
numbers = list(map(int, input().split()))

write = 0                                     # the next position that should receive a non-zero number
for i in range(n):                            # i reads every position from left to right
    if numbers[i] != 0:
        # swap: the non-zero moves down to position write, the 0 waiting there moves up to i
        numbers[write], numbers[i] = numbers[i], numbers[write]
        write += 1                            # positions 0 .. write-1 now hold the non-zeros, in their old order

print(' '.join(map(str, numbers)))
