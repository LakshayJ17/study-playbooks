import sys


def same_letters(a, b):
    # anagrams have the same count of every letter a..z
    count = [0] * 26
    for ch in a:
        count[ord(ch) - ord('a')] += 1
    for ch in b:
        count[ord(ch) - ord('a')] -= 1
    return all(c == 0 for c in count)


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    words = data[1:1 + n]

    used = [False] * n                 # used[j] = word j already has a group
    lines = []
    for i in range(n):
        if used[i]:
            continue
        group = [words[i]]             # word i starts a new group
        used[i] = True
        for j in range(i + 1, n):      # compare it with every later word that has no group
            if not used[j] and same_letters(words[i], words[j]):
                group.append(words[j])
                used[j] = True
        lines.append(' '.join(group))

    print('\n'.join(lines))


main()
