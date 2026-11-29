import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    words = data[1:1 + n]

    groups = {}                        # key -> the words with exactly those letters, in input order
    for w in words:
        key = ''.join(sorted(w))       # anagrams give the same key: "eat", "tea", "ate" all give "aet"
        if key not in groups:
            groups[key] = []           # a new group; a dict remembers the order keys were added
        groups[key].append(w)

    # groups in the order their first word appeared; words inside a group in input order
    print('\n'.join(' '.join(g) for g in groups.values()))


main()
