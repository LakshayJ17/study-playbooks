import sys
from itertools import permutations


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    nums = data[1:1 + n]                 # keep them as strings

    best = ""
    for order in permutations(nums):     # every order of the numbers: n! of them
        glued = "".join(order)
        # every order uses the same digits, so all glued strings have the same length:
        # for equal lengths, text order is number order
        if glued > best:
            best = glued

    result = best
    if result[0] == "0":                 # every number was 0
        result = "0"
    print(result)


main()
