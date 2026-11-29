import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = list(map(int, data[1:1 + n]))

    stack = []                    # candidates for leader, read left to right; they always go down
    for x in a:
        # x stands to the right of these and is at least as big, so they can no longer be leaders
        while stack and stack[-1] <= x:
            stack.pop()
        stack.append(x)           # x has nothing bigger to its right yet: it is a candidate

    print(' '.join(map(str, stack)))   # the survivors, bottom to top, are the leaders in order


main()
