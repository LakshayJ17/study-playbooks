import sys

MOD = 10000   # the modulus reported for this problem; check your statement
E = 20        # no prime power above 2^19 fits under 10^6, so e stays below 20


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])

    # chains[e] = ways one prime's power can climb from 0 to end at exactly e,
    #             never going down, over the k places of the array
    chains = [1] * (E + 1)            # k = 1: the only place must hold e
    for step in range(1, k):          # add one more place at the end, holding e:
        for e in range(1, E + 1):     # the place before it may hold any power from 0 to e, so
            # new chains[e] = old chains[0] + ... + old chains[e] (chains[e - 1] is already new)
            chains[e] = (chains[e] + chains[e - 1]) % MOD

    total = 0
    for m in range(1, n + 1):         # m = the last element of the array
        count = 1                     # arrays that end with m
        x = m
        p = 2
        while p * p <= x:             # split m into prime powers p^e
            e = 0
            while x % p == 0:
                x //= p
                e += 1
            count = count * chains[e] % MOD   # each prime climbs on its own, so multiply
            p += 1
        if x > 1:                     # one prime is left over, with power 1
            count = count * chains[1] % MOD
        total = (total + count) % MOD

    print(total)


main()
