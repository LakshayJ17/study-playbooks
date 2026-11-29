import sys


def main():
    data = sys.stdin.read().split()
    s, t = data[0], data[1]

    if len(s) != len(t):
        print("NO")                          # different lengths can never use the same letters
        return

    count = [0] * 26                         # count[0] is for 'a', count[1] for 'b', ..., count[25] for 'z'
    for ch in s:
        count[ord(ch) - ord('a')] += 1       # s puts its letters in
    for ch in t:
        count[ord(ch) - ord('a')] -= 1       # t takes its letters out

    for c in count:
        if c != 0:
            print("NO")                      # some letter appears a different number of times
            return
    print("YES")


main()
