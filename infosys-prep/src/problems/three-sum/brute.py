# Brute force: try every three positions first < second < third and keep each zero-sum triplet once
n = int(input())                                  # n = how many numbers
numbers = sorted(map(int, input().split()))       # sorted, so every triplet comes out smallest number first

found = set()                                     # a set keeps one copy of each triplet
for first in range(n):
    for second in range(first + 1, n):
        for third in range(second + 1, n):
            if numbers[first] + numbers[second] + numbers[third] == 0:
                found.add((numbers[first], numbers[second], numbers[third]))

triplets = sorted(found)                          # smallest triplet first
lines = [str(len(triplets))]
for triplet in triplets:
    lines.append(f"{triplet[0]} {triplet[1]} {triplet[2]}")
print('\n'.join(lines))
