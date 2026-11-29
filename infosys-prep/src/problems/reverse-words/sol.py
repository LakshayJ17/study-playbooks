import sys


def main():
    line = sys.stdin.readline()
    words = line.split()          # split() with no argument cuts at every run of spaces and drops empty pieces

    out = []
    for i in range(len(words) - 1, -1, -1):   # from the last word back to the first
        out.append(words[i])

    print(' '.join(out))          # exactly one space between words, none at the ends


main()
