import sys


def main():
    data = sys.stdin.read().split()
    s, t = data[0], data[1]

    # sort the letters of each word: anagrams become the very same string
    sorted_s = sorted(s)
    sorted_t = sorted(t)
    print("YES" if sorted_s == sorted_t else "NO")


main()
