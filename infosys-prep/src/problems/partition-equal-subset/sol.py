n = int(input())                              # n = how many numbers
numbers = list(map(int, input().split()))

total = sum(numbers)
if total % 2 == 1:
    print("No")                               # an odd total cannot be cut into two equal whole halves
else:
    half = total // 2                         # one group must add up to exactly half

    # possible[amount] = True when some of the numbers seen so far add up to exactly amount
    possible = [False] * (half + 1)
    possible[0] = True                        # pick no numbers: the sum is 0
    for number in numbers:
        # walk amount DOWNWARDS, so possible[amount - number] still means "without this number":
        # that way each number is used at most once
        for amount in range(half, number - 1, -1):
            if possible[amount - number]:
                possible[amount] = True       # the group that made (amount - number), plus this number, makes amount

    print("Yes" if possible[half] else "No")
