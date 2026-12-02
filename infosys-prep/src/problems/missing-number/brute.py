import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = list(map(int, data[1:n]))      # the n - 1 numbers we were given (data[0] is n itself)

    for v in range(1, n + 1):          # try every value from 1 to n
        found = False
        for x in a:                    # search the whole list for v
            if x == v:
                found = True
                break
        if not found:
            print(v)                   # the first value we cannot find is the missing one
            return


main()
