n = int(input())                              # n = how many numbers
numbers = list(map(int, input().split()))

answer = [-1] * n      # answer[i] = the first bigger number to the right of position i; -1 until one shows up
stack = []             # positions still waiting for a bigger number (the newest on top)
for i in range(n):
    # numbers[i] answers every smaller number waiting on top of the stack
    while stack and numbers[stack[-1]] < numbers[i]:
        answer[stack.pop()] = numbers[i]
    stack.append(i)    # now position i waits for its own bigger number

print(' '.join(map(str, answer)))
