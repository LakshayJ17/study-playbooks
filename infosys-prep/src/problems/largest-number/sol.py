from functools import cmp_to_key


def compare(first, second):
    # first should come before second if gluing first then second makes a bigger string
    if first + second > second + first:
        return -1          # negative: first goes before second
    if first + second < second + first:
        return 1           # positive: second goes before first
    return 0


n = int(input())                   # n = how many numbers
numbers = input().split()          # keep them as strings, like "30"

numbers.sort(key=cmp_to_key(compare))
result = "".join(numbers)

if result[0] == "0":               # every number was 0
    result = "0"
print(result)
