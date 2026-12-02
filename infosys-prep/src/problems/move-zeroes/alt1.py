n = int(input())                              # n = how many numbers
numbers = list(map(int, input().split()))

write = 0                                     # the next position that should receive a non-zero number
for i in range(n):                            # pass 1: copy every non-zero down, keeping its order
    if numbers[i] != 0:
        numbers[write] = numbers[i]
        write += 1

for i in range(write, n):                     # pass 2: every position after write-1 must hold a 0
    numbers[i] = 0

print(' '.join(map(str, numbers)))
