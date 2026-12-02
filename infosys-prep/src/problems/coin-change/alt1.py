from collections import deque

n, amount = map(int, input().split())
coins = list(map(int, input().split()))

# fewest[value] = the fewest coins that make exactly value; -1 means "not reached yet"
fewest = [-1] * (amount + 1)
fewest[0] = 0
queue = deque([0])                        # values to grow from, in order of coins used

while queue:
    value = queue.popleft()
    for coin in coins:
        next_value = value + coin         # add one more coin
        if next_value <= amount and fewest[next_value] == -1:
            # the first visit uses the fewest coins, because the queue goes level by level
            fewest[next_value] = fewest[value] + 1
            queue.append(next_value)

print(fewest[amount])                     # still -1 if the amount was never reached
