# Brute force: follow every route out of source and keep the fastest arrival at each computer


def walk(node, time):
    # follow every route out of node that does not visit a computer twice
    for receiver, delay in cables[node]:
        if not on_route[receiver]:
            if time + delay < arrival[receiver]:
                arrival[receiver] = time + delay  # a faster arrival at receiver
            on_route[receiver] = True
            walk(receiver, time + delay)
            on_route[receiver] = False        # step back, so other routes may pass through it


n, m, source = map(int, input().split())      # n computers (1..n), m cables, the signal starts at source
cables = [[] for _ in range(n + 1)]           # cables[sender] = list of (receiver, delay)
for _ in range(m):
    sender, receiver, delay = map(int, input().split())
    cables[sender].append((receiver, delay))

INF = 10**18                                  # means "not reached yet"
arrival = [INF] * (n + 1)                     # arrival[node] = the fastest arrival at node found so far
arrival[source] = 0
on_route = [False] * (n + 1)                  # on_route[node]: node is already on the current route
on_route[source] = True
walk(source, 0)

last = max(arrival[1:])                       # every computer has the signal when the LAST one gets it
print(last if last < INF else -1)
