import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = list(map(int, data[1:1 + n]))
    max_value = max(a)
    budget = n // 2

    # every XOR of these numbers is below M = 2^bits (next power of two above the max)
    M, bits = 1, 0
    while M <= max_value:
        M *= 2
        bits += 1

    # Shortcut: any XOR that can be made at all needs at most `bits` numbers.
    # So if the budget is at least `bits`, the budget never stops us: find every reachable XOR.
    if budget >= bits:
        reachable = {0}
        for v in a:
            if v not in reachable:      # v adds new values only if it is not reachable yet
                reachable |= {x ^ v for x in reachable}
        print(max(reachable))
        return

    INF = n + 1                     # "cannot be made" (more than n numbers)
    min_count = [INF] * M           # min_count[x] = fewest numbers whose XOR is x
    min_count[0] = 0                # choosing nothing gives 0

    values = range(M)
    for v in a:
        # skip v (keep old) or take v on top of x ^ v
        taken = [min_count[x ^ v] + 1 for x in values]
        min_count = list(map(min, min_count, taken))

    answer = 0
    for x in range(M - 1, 0, -1):   # largest value first, at least one number
        if min_count[x] <= budget:
            answer = x
            break
    print(answer)


main()
