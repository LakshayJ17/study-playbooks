# Brute force: try every three places i < j < k and keep each zero-sum triplet once
import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = sorted(map(int, data[1:1 + n]))      # sorted, so every triplet comes out as x <= y <= z

    found = set()                            # a set keeps one copy of each triplet
    for i in range(n):
        for j in range(i + 1, n):
            for k in range(j + 1, n):
                if a[i] + a[j] + a[k] == 0:
                    found.add((a[i], a[j], a[k]))

    lines = [str(len(found))]
    for x, y, z in sorted(found):            # smallest triplet first
        lines.append(f"{x} {y} {z}")
    print('\n'.join(lines))


main()
