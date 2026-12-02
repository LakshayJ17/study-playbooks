import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    h = list(map(int, data[1:1 + n]))

    best = 0
    for i in range(n):
        for j in range(i + 1, n):             # every pair of poles i < j
            width = j - i
            height = min(h[i], h[j])          # water stops at the shorter pole
            best = max(best, height * width)

    print(best)


main()
