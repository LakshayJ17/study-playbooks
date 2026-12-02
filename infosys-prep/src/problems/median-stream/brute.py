import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    seen = []    # every number so far, in arrival order
    out = []
    for t in range(n):
        x = int(data[1 + t])
        seen.append(x)
        s = sorted(seen)                                # sort everything seen so far, from scratch
        k = len(s)
        if k % 2 == 1:
            median = float(s[k // 2])                   # odd count: the middle number
        else:
            median = (s[k // 2 - 1] + s[k // 2]) / 2    # even count: the average of the two middle numbers
        out.append(f"{median:.1f}")
    print(' '.join(out))


main()
