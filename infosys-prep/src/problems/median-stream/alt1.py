from bisect import insort

n = int(input())                              # n = how many numbers arrive
numbers = list(map(int, input().split()))

seen = []                                     # every number so far, always kept in sorted order
medians = []
for number in numbers:
    insort(seen, number)                      # binary search for its position, then slide the bigger ones right
    count = len(seen)
    if count % 2 == 1:
        median = float(seen[count // 2])                          # odd count: the one in the middle
    else:
        median = (seen[count // 2 - 1] + seen[count // 2]) / 2    # even count: the two in the middle
    medians.append(f"{median:.1f}")

print(' '.join(medians))
