import sys
from functools import cmp_to_key


def compare(a, b):
    # a should come first if gluing a then b makes a bigger string
    if a + b > b + a:
        return -1
    if a + b < b + a:
        return 1
    return 0


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    nums = data[1:1 + n]                 # keep them as strings

    nums.sort(key=cmp_to_key(compare))
    result = "".join(nums)

    if result[0] == "0":                 # every number was 0
        result = "0"
    print(result)


main()
