import sys


def main():
    s = sys.stdin.readline().rstrip('\n')   # the whole line, spaces and signs included

    lo, hi = 0, len(s) - 1                  # one pointer at each end
    while lo < hi:
        if not s[lo].isalnum():
            lo += 1                         # a space or a sign on the left: skip it
        elif not s[hi].isalnum():
            hi -= 1                         # a space or a sign on the right: skip it
        elif s[lo].lower() != s[hi].lower():
            print("NO")                     # two real characters that differ: not a palindrome
            return
        else:
            lo += 1                         # this pair matches: move both pointers inwards
            hi -= 1

    print("YES")


main()
