# Brute force: AND together every number from low to high, one by one
low, high = map(int, input().split())

answer = low
number = low + 1
while number <= high and answer != 0:    # once answer is 0, AND can never switch a bit back on
    answer &= number
    number += 1

print(answer)
