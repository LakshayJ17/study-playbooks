# Brute force: take the words from the left and glue each one to the FRONT of the answer
import sys


def main():
    line = sys.stdin.readline()
    words = line.split()              # cut at every run of spaces

    ans = ""
    for word in words:                # the words from left to right
        if ans == "":
            ans = word                # the first word
        else:
            ans = word + " " + ans    # glue in front: this copies the whole answer so far

    print(ans)


main()
