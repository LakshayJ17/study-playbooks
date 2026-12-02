import sys

MOD = 10000        # the modulus reported for this problem; check your statement
MAX_POWER = 20     # no prime power above 2^19 fits under 10^6, so a power stays below 20

# n and length may come on one line or on two lines, so read all the numbers at once
n, length = map(int, sys.stdin.read().split())

# climbs[power] = ways one prime's power can climb from 0 and end at exactly 'power',
#                 never going down, over the 'length' places of the array
climbs = [1] * (MAX_POWER + 1)        # length 1: the only place must hold that power
for step in range(1, length):         # add one more place at the end, holding 'power':
    for power in range(1, MAX_POWER + 1):   # the place before it may hold any power from 0 to 'power', so
        # new climbs[power] = old climbs[0] + ... + old climbs[power] (climbs[power - 1] is already new)
        climbs[power] = (climbs[power] + climbs[power - 1]) % MOD

total = 0
for last in range(1, n + 1):          # last = the last element of the array
    count = 1                         # how many arrays end with 'last'
    rest = last
    prime = 2
    while prime * prime <= rest:      # split 'last' into prime powers
        power = 0
        while rest % prime == 0:
            rest //= prime
            power += 1
        count = count * climbs[power] % MOD   # each prime climbs on its own, so multiply
        prime += 1
    if rest > 1:                      # one prime is left over, with power 1
        count = count * climbs[1] % MOD
    total = (total + count) % MOD

print(total)
