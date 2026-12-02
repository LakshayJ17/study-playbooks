import sys


def main():
    s = sys.stdin.read().split()[0]

    # count how many times each letter appears
    count = {}
    for ch in s:
        count[ch] = count.get(ch, 0) + 1

    # try every number of pieces p, from the most possible down to 1
    for p in range(len(s), 0, -1):
        ok = True
        for c in count.values():
            if c % p != 0:
                ok = False          # this letter cannot be shared equally among p pieces
                break
        if ok:
            print(p)                # the first p that works is the largest
            return


main()
