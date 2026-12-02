# Brute force: try every start day, move the end day right with a running total
n, target = map(int, input().split())          # n = how many days
profits = list(map(int, input().split()))      # the profit of each day (a loss is negative)

count = 0
for i in range(n):                # i = position of the start day
    total = 0                     # total of days i..j
    for j in range(i, n):         # j = position of the end day
        total += profits[j]
        if total == target:
            count += 1

print(count)
