n = int(input())                             # n = how many numbers
numbers = list(map(int, input().split()))

stack = []                        # candidates for leader, read left to right; they always go down
for number in numbers:
    # this number stands to the right of these and is at least as big, so they can no longer be leaders
    while stack and stack[-1] <= number:
        stack.pop()
    stack.append(number)          # nothing bigger is to its right yet: it is a candidate

print(' '.join(map(str, stack)))  # the survivors, bottom to top, are the leaders in order
