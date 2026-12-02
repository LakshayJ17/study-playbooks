# Brute force: fewest[i] = fewest jumps to position i; from each reached position try every jump length.
n = int(input())                              # n = how many positions
max_jump = list(map(int, input().split()))

INF = float('inf')          # "infinity": a value meaning "not reached yet"
fewest = [INF] * n          # fewest[i] = fewest jumps to reach position i
fewest[0] = 0
for i in range(n):                          # positions from left to right
    if fewest[i] == INF:
        continue                            # position i cannot be reached, so we cannot jump from it
    for step in range(1, max_jump[i] + 1):  # try every jump length from position i
        j = i + step                        # the position we land on
        if j >= n:
            break
        fewest[j] = min(fewest[j], fewest[i] + 1)

print(fewest[n - 1] if fewest[n - 1] != INF else -1)
