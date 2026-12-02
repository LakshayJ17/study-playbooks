MOD = 10**9 + 7

digits = input().strip()                  # the digit string, read as text
n = len(digits)                           # n = how many digits

# ways[i] = how many ways the first i digits, digits[0:i], can be read as letters (modulo MOD)
ways = [0] * (n + 1)
ways[0] = 1                               # before any digit: one way (nothing read yet)
for i in range(1, n + 1):
    # the last letter uses ONE digit, digits[i-1]: it must be 1..9 (a lone 0 is no letter)
    if digits[i - 1] != '0':
        ways[i] = ways[i - 1]
    # the last letter uses TWO digits, digits[i-2] and digits[i-1]: together they must make 10..26
    if i >= 2:
        pair = int(digits[i - 2:i])
        if 10 <= pair <= 26:
            ways[i] = (ways[i] + ways[i - 2]) % MOD

print(ways[n])
