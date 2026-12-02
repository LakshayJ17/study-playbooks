# Brute force: count the run at the front of the word, write it, cut it off, repeat
import sys


def main():
    s = sys.stdin.read().split()[0]

    out = []
    while s:                                   # until no letters are left
        k = 1
        while k < len(s) and s[k] == s[0]:     # how many copies of s[0] stand at the front
            k += 1
        out.append(s[0] + str(k))              # the letter and its run length
        s = s[k:]                              # cut the run off (this copies the rest of the word)

    print(''.join(out))


main()
