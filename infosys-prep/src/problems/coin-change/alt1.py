import sys
from collections import deque


def main():
    data = sys.stdin.read().split()
    n, amount = int(data[0]), int(data[1])
    coins = list(map(int, data[2:2 + n]))

    # dist[x] = fewest coins to make exactly x; -1 means "not reached yet"
    dist = [-1] * (amount + 1)
    dist[0] = 0
    queue = deque([0])                # amounts to grow from, in order of coins used

    while queue:
        x = queue.popleft()
        for c in coins:
            y = x + c                 # add one more coin
            if y <= amount and dist[y] == -1:
                dist[y] = dist[x] + 1     # first visit = fewest coins, since the queue goes level by level
                queue.append(y)

    print(dist[amount])               # still -1 if amount was never reached


main()
