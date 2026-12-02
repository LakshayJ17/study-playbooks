import sys

MOD = 10**9 + 7


def count(s, i):
    # the number of ways to read s[i:], found by trying both cuts every time (no table)
    if i == len(s):
        return 1                                  # everything is read: one finished message
    ways = 0
    if s[i] != '0':
        ways += count(s, i + 1)                   # the next letter uses one digit, 1..9
    if i + 1 < len(s) and 10 <= int(s[i:i + 2]) <= 26:
        ways += count(s, i + 2)                   # the next letter uses two digits, 10..26
    return ways


def main():
    s = sys.stdin.read().split()[0]
    print(count(s, 0) % MOD)


main()
