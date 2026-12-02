n, m, health = map(int, input().split())     # n = how many villains, m = how many heroes
villains = list(map(int, input().split()))

hero_total = m * health                       # total health of all heroes together

# prefix[i] = total health of the first i villains (the ones that go when we remove i)
prefix = [0] * (n + 1)
for i in range(n):
    prefix[i + 1] = prefix[i] + villains[i]

# "i removals are enough" is no, no, ..., yes, yes: removing more never hurts.
# Binary search for the first i that is enough (i = n, remove everyone, always is).
low, high = 0, n
while low < high:
    mid = (low + high) // 2
    if prefix[n] - prefix[mid] <= hero_total:   # the villains left after mid removals fit
        high = mid
    else:
        low = mid + 1

print(low)
