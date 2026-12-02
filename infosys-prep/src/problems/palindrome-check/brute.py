import sys


def main():
    s = sys.stdin.readline().rstrip('\n')   # the whole line, spaces and signs included

    # keep only letters and digits, in lower case
    text = ''
    for ch in s:
        if ch.isalnum():
            text += ch.lower()

    # peel the ends: the first and last characters must match, then check what is left inside
    while len(text) >= 2:
        if text[0] != text[-1]:
            print("NO")
            return
        text = text[1:-1]                   # a new, shorter copy without the two ends

    print("YES")                            # 0 or 1 characters left: nothing can break the mirror


main()
