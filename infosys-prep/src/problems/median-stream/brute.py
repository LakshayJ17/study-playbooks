# Brute force: after each new number, sort everything seen so far and read the middle
n = int(input())                              # n = how many numbers arrive
numbers = list(map(int, input().split()))

seen = []                                     # every number so far, in arrival order
medians = []
for number in numbers:
    seen.append(number)
    ordered = sorted(seen)                    # sort everything seen so far, from scratch
    count = len(ordered)
    if count % 2 == 1:
        median = float(ordered[count // 2])                             # odd count: the middle number
    else:
        median = (ordered[count // 2 - 1] + ordered[count // 2]) / 2    # even count: the average of the two middle numbers
    medians.append(f"{median:.1f}")
print(' '.join(medians))
