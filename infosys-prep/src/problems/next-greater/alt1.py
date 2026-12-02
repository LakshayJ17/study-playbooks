n = int(input())                              # n = how many numbers
numbers = list(map(int, input().split()))

answer = [-1] * n
stack = []   # values to the right of position i that may still be an answer; the nearest one is on top
for i in range(n - 1, -1, -1):                # walk from the right end to the left
    # a value <= numbers[i] can never be the answer for numbers[i], or for anyone to its left:
    # numbers[i] is nearer to them and at least as big
    while stack and stack[-1] <= numbers[i]:
        stack.pop()
    if stack:
        answer[i] = stack[-1]                 # the nearest bigger value on the right
    stack.append(numbers[i])                  # numbers[i] may be the answer for numbers to its left

print(' '.join(map(str, answer)))
