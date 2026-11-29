import sys


def main():
    s = sys.stdin.read().split()[0]
    n = len(s)

    out = []                              # pieces of the answer, joined once at the end
    i = 0                                 # where the current run of equal letters starts
    while i < n:
        j = i
        while j < n and s[j] == s[i]:     # move j past every letter equal to s[i]
            j += 1
        out.append(s[i])                  # the letter of this run
        out.append(str(j - i))            # its length: places i .. j-1, so j - i letters
        i = j                             # the next run starts where this one stopped

    print(''.join(out))


main()
