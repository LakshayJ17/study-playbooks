import sys


def main():
    data = sys.stdin.read().split()
    s, t = data[0], data[1]

    if len(s) != len(t):
        print("NO")                          # different lengths can never use the same letters
        return

    used = [False] * len(t)                  # used[j] becomes True once t[j] is crossed out
    for ch in s:
        found = False
        for j in range(len(t)):              # walk t to find an unused copy of ch
            if not used[j] and t[j] == ch:
                used[j] = True               # cross it out so it is not used twice
                found = True
                break
        if not found:
            print("NO")                      # ch has no partner left in t
            return
    print("YES")                             # every letter of s found its own partner in t


main()
