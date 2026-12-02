import sys


def main():
    s = sys.stdin.read().split()[0]

    for i in range(len(s)):
        # count s[i] by scanning the whole word again
        times = 0
        for j in range(len(s)):
            if s[j] == s[i]:
                times += 1
        if times == 1:
            print(s[i])             # the first character (in word order) that appears once
            return

    print(-1)


main()
