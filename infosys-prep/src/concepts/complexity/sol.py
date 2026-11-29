import sys


def main():
    # read EVERYTHING at once: much faster than calling input() 100,000 times
    data = sys.stdin.read().split()
    n = int(data[0])
    nums = list(map(int, data[1:1 + n]))

    total = 0
    for x in nums:        # one pass over the numbers: O(n)
        total += x

    # one answer, one print (with many answers, collect them in a list and print once at the end)
    print(total)


main()
