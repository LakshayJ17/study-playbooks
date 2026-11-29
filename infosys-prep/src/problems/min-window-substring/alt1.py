import sys


def first_window(s, t, size):
    """Start of the leftmost window of this size that covers t, or -1 if there is none."""
    need = {}
    for ch in t:
        need[ch] = need.get(ch, 0) + 1
    missing = len(t)
    for i in range(len(s)):
        ch = s[i]
        if need.get(ch, 0) > 0:
            missing -= 1
        need[ch] = need.get(ch, 0) - 1
        if i >= size:                    # keep exactly `size` characters: s[i-size] leaves
            gone = s[i - size]
            need[gone] += 1
            if need[gone] > 0:
                missing += 1
        if i >= size - 1 and missing == 0:
            return i - size + 1
    return -1


def main():
    data = sys.stdin.read().split()
    s, t = data[0], data[1]

    # if a window of some size works, every bigger size works too, so binary search the smallest size
    lo, hi = len(t), len(s)
    if lo > hi or first_window(s, t, hi) == -1:
        print(-1)
        return
    while lo < hi:
        mid = (lo + hi) // 2
        if first_window(s, t, mid) != -1:
            hi = mid                     # mid is enough: the answer is mid or smaller
        else:
            lo = mid + 1                 # mid is too short
    start = first_window(s, t, lo)
    print(s[start:start + lo])


main()
