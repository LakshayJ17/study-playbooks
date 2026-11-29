import sys


def main():
    data = sys.stdin.read().split()
    s = data[0]
    n = int(data[1])
    words = set(data[2:2 + n])    # a set answers "is this a dictionary word?" in one step

    m = len(s)
    # dp[i] = True when the first i letters, s[0:i], can be cut into dictionary words
    dp = [False] * (m + 1)
    dp[0] = True                  # the empty start needs no words at all
    for i in range(1, m + 1):
        for j in range(i):        # j = where the LAST word of s[0:i] starts
            # s[0:j] must be cuttable, and s[j:i] must be one dictionary word
            if dp[j] and s[j:i] in words:
                dp[i] = True
                break             # one way is enough
    print("Yes" if dp[m] else "No")


main()
