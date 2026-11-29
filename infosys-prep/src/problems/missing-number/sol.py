import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = list(map(int, data[1:n]))      # the n - 1 numbers we were given (data[0] is n itself)

    full = n * (n + 1) // 2            # 1 + 2 + ... + n, the total if nothing were missing
    have = 0                           # the total of the numbers we actually got
    for x in a:
        have += x

    print(full - have)                 # the gap between the two totals is the missing number


main()
