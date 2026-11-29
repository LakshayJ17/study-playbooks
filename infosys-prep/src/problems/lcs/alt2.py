import sys


def main():
    data = sys.stdin.read().split()
    s, t = data[0], data[1]
    m, n = len(s), len(t)

    # keep only two rows of the table: prev = row i - 1, cur = row i
    prev = [0] * (n + 1)                  # row 0: all 0
    for i in range(1, m + 1):
        cur = [0] * (n + 1)               # cur[0] = 0: column 0 is always 0
        for j in range(1, n + 1):
            if s[i - 1] == t[j - 1]:
                cur[j] = prev[j - 1] + 1          # match: diagonal + 1
            else:
                cur[j] = max(prev[j], cur[j - 1])  # best of up and left
        prev = cur                        # row i becomes "the row above" for row i + 1

    print(prev[n])


main()
