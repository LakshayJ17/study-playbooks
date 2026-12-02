# Brute force: recursion that tries a 1-digit and a 2-digit letter at every position, with no table
MOD = 10**9 + 7


def count(i):
    # how many ways to read digits[i:], found by trying both cuts every time
    if i == len(digits):
        return 1                                  # everything is read: one finished message
    total = 0
    if digits[i] != '0':
        total += count(i + 1)                     # the next letter uses one digit, 1..9
    if i + 1 < len(digits) and 10 <= int(digits[i:i + 2]) <= 26:
        total += count(i + 2)                     # the next letter uses two digits, 10..26
    return total


digits = input().strip()
print(count(0) % MOD)
