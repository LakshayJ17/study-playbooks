import sys
from collections import deque


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = list(map(int, data[1:1 + n]))

    dist = [-1] * n          # dist[j] = fewest jumps to reach place j (-1 = not reached yet)
    dist[0] = 0
    queue = deque([0])       # places in the order they were reached: fewer jumps first
    reach = 0                # every place up to reach has already been put in the queue
    while queue:
        i = queue.popleft()
        last = min(n - 1, i + a[i])              # the farthest place one jump from i can land on
        for j in range(reach + 1, last + 1):     # only places nobody has reached yet
            dist[j] = dist[i] + 1
            queue.append(j)
        reach = max(reach, last)

    print(dist[n - 1])


main()
