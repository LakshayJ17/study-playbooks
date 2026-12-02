# Brute force: bubble each 0 one step right, again and again, until no 0 sits before a non-zero
n = int(input())                              # n = how many numbers
numbers = list(map(int, input().split()))

changed = True
while changed:                                # repeat whole passes until nothing moves
    changed = False
    for i in range(n - 1):
        if numbers[i] == 0 and numbers[i + 1] != 0:
            numbers[i], numbers[i + 1] = numbers[i + 1], numbers[i]   # the 0 steps one position right
            changed = True

print(' '.join(map(str, numbers)))
