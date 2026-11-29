import sys


def main():
    s = sys.stdin.read().split()[0]

    # pass 1: count every character
    count = {}
    for ch in s:
        count[ch] = count.get(ch, 0) + 1

    # pass 2: the first character (in word order) with count 1 wins
    for ch in s:
        if count[ch] == 1:
            print(ch)
            return

    print(-1)


main()
