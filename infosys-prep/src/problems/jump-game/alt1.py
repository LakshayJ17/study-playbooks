from collections import deque

n = int(input())                              # n = how many positions
max_jump = list(map(int, input().split()))

fewest = [-1] * n        # fewest[j] = fewest jumps to reach position j (-1 = not reached yet)
fewest[0] = 0
queue = deque([0])       # positions in the order they were reached: fewer jumps first
reach = 0                # every position up to reach has already been put in the queue
while queue:
    i = queue.popleft()
    last = min(n - 1, i + max_jump[i])       # the farthest position one jump from i can land on
    for j in range(reach + 1, last + 1):     # only positions nobody has reached yet
        fewest[j] = fewest[i] + 1
        queue.append(j)
    reach = max(reach, last)

print(fewest[n - 1])
