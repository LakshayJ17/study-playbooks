import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = sorted(map(int, data[1:1 + n]))      # sort first: the pointers need it, and repeats sit side by side

    found = []
    for i in range(n - 2):
        if i > 0 and a[i] == a[i - 1]:
            continue                         # same first number as the last i: it would find the same triplets
        lo, hi = i + 1, n - 1
        while lo < hi:
            total = a[i] + a[lo] + a[hi]
            if total < 0:
                lo += 1                      # too small: only a bigger middle number can help
            elif total > 0:
                hi -= 1                      # too big: only a smaller last number can help
            else:
                found.append((a[i], a[lo], a[hi]))
                lo += 1
                hi -= 1
                while lo < hi and a[lo] == a[lo - 1]:
                    lo += 1                  # skip copies of the middle number we just used

    lines = [str(len(found))]
    for x, y, z in found:
        lines.append(f"{x} {y} {z}")
    print('\n'.join(lines))


main()
