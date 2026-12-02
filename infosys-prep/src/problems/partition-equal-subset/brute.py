# Brute force: try every way to put each number into group A or group B
n = int(input())                              # n = how many numbers
numbers = list(map(int, input().split()))

total = sum(numbers)
answer = "No"
# split runs over all 2^n splits: bit i of split is 1 when numbers[i] goes to group A
for split in range(1 << n):
    group_a = 0
    for i in range(n):
        if (split >> i) & 1:
            group_a += numbers[i]
    if 2 * group_a == total:                  # group B holds the rest, total - group_a, so both are equal
        answer = "Yes"
        break

print(answer)
