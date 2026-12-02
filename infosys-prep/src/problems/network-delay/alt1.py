n, m, source = map(int, input().split())      # n computers (1..n), m cables, the signal starts at source
cables = []                                   # every cable as (sender, receiver, delay)
for _ in range(m):
    sender, receiver, delay = map(int, input().split())
    cables.append((sender, receiver, delay))

INF = 10**18                                  # means "not reached yet"
arrival = [INF] * (n + 1)
arrival[source] = 0
# a fastest route uses at most n - 1 cables, so n - 1 rounds are always enough
for _ in range(n - 1):
    changed = False
    for sender, receiver, delay in cables:    # try every cable once per round
        if arrival[sender] + delay < arrival[receiver]:   # (a computer at INF never improves anything: INF + delay is huge)
            arrival[receiver] = arrival[sender] + delay
            changed = True
    if not changed:
        break                                 # a whole round with no change: every arrival time is final

last = max(arrival[1:])
print(last if last < INF else -1)
