MOD = 1000000007

n = int(input())                     # n = how many steps

# factorial[i] = i! % MOD, for i = 0 .. n
factorial = [1] * (n + 1)
for i in range(1, n + 1):
    factorial[i] = factorial[i - 1] * i % MOD

# inverse[i] = the number that undoes "times i!" under % MOD
# (Fermat's rule: x to the power MOD - 2 undoes x, because MOD is prime)
inverse = [1] * (n + 1)
inverse[n] = pow(factorial[n], MOD - 2, MOD)
for i in range(n, 0, -1):
    inverse[i - 1] = inverse[i] * i % MOD

total = 0
for twos in range(n // 2 + 1):       # twos = how many 2-steps the way uses
    moves = n - twos                 # twos 2-steps plus (n - 2 * twos) 1-steps
    # choose which of the moves are the 2-steps: C(moves, twos) = moves! / (twos! * (moves - twos)!)
    group = factorial[moves] * inverse[twos] % MOD * inverse[moves - twos] % MOD
    total = (total + group) % MOD

print(total)
