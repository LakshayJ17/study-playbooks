import sys


def main():
    s = sys.stdin.readline().rstrip('\n')

    # keep only letters and digits, in lower case
    clean = []
    for ch in s:
        if ch.isalnum():
            clean.append(ch.lower())

    forward = ''.join(clean)
    backward = forward[::-1]                # the same characters, last one first
    print("YES" if forward == backward else "NO")


main()
