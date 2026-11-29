import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    words = data[1:1 + n]

    groups = {}
    for w in words:
        count = [0] * 26                       # count[0] = how many a's, count[1] = how many b's, ...
        for ch in w:
            count[ord(ch) - ord('a')] += 1
        key = tuple(count)                     # anagrams have the same 26 counts (a list cannot be a key, a tuple can)
        if key not in groups:
            groups[key] = []
        groups[key].append(w)

    print('\n'.join(' '.join(g) for g in groups.values()))


main()
