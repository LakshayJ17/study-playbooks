import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    nums = list(map(int, data[1:1 + n]))

    count = {}      # value -> how many times we have seen it
    order = []      # values in the order they first appeared
    for x in nums:
        if x not in count:
            count[x] = 0
            order.append(x)
        count[x] += 1

    for x in order:
        print(x, count[x])


main()
