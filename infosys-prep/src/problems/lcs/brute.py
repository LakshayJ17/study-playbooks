import sys


def is_subsequence(sub, t):
    # walk through t once, ticking off the characters of sub in order
    k = 0
    for ch in t:
        if k < len(sub) and sub[k] == ch:
            k += 1
    return k == len(sub)


def main():
    data = sys.stdin.read().split()
    s, t = data[0], data[1]
    m, n = len(s), len(t)

    best = 0
    for mask in range(1 << m):          # each mask picks a subsequence of s: bit i = 1 keeps s[i]
        sub = ''
        for i in range(m):
            if (mask >> i) & 1:
                sub += s[i]
        if len(sub) > best and is_subsequence(sub, t):
            best = len(sub)

    print(best)


main()
