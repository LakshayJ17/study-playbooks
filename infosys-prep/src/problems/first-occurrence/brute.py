import sys


def main():
    data = sys.stdin.read().split()
    n, target = int(data[0]), int(data[1])
    a = list(map(int, data[2:2 + n]))

    ans = -1                     # stays -1 if the target never shows up
    for i in range(n):           # walk from the left
        if a[i] == target:
            ans = i              # the first match from the left is the first occurrence
            break

    print(ans)


main()
