# Brute force: start a chain at every position and try every valid next neighbour, with nothing saved.
n = int(input())                             # n = how many numbers
numbers = list(map(int, input().split()))


def can_follow(left, right):
    # right may come right after left: strictly bigger, and the bitwise rule holds
    return left < right and (left & right) * 2 < (left | right)


def longest_from(i):
    # try every valid next neighbour j and go deeper; nothing is saved,
    # so every valid chain that starts at i is walked one by one
    result = 1                        # numbers[i] alone is a chain
    for j in range(i + 1, n):
        if can_follow(numbers[i], numbers[j]):
            result = max(result, 1 + longest_from(j))
    return result


best = 0
for i in range(n):                    # a chain can start anywhere
    best = max(best, longest_from(i))

print(best)
