import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    nums = data[1:1 + n]                       # keep them as strings

    # long enough to see any difference between two numbers: twice the longest one
    L = 2 * max(len(x) for x in nums)

    def key(x):
        # repeat the digits of x and cut to L characters: "3" -> "3333", "30" -> "3030" (L = 4)
        return (x * (L // len(x) + 1))[:L]

    nums.sort(key=key, reverse=True)           # biggest key first, a plain text sort
    result = "".join(nums)

    if result[0] == "0":                       # every number was 0
        result = "0"
    print(result)


main()
