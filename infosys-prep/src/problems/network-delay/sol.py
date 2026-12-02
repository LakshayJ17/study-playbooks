import heapq

n, m, source = map(int, input().split())      # n computers (1..n), m cables, the signal starts at source
cables = [[] for _ in range(n + 1)]           # cables[sender] = list of (receiver, delay): a one-way cable that takes delay time
for _ in range(m):
    sender, receiver, delay = map(int, input().split())
    cables[sender].append((receiver, delay))

INF = 10**18                                  # means "not reached yet"
arrival = [INF] * (n + 1)                     # arrival[node] = the earliest time we know the signal can reach node
arrival[source] = 0
heap = [(0, source)]                          # (time, node) pairs; heapq always hands out the smallest time first
while heap:
    time, node = heapq.heappop(heap)
    if time > arrival[node]:
        continue                              # an old entry: node was already reached sooner
    for receiver, delay in cables[node]:
        if time + delay < arrival[receiver]:  # going through node reaches receiver sooner
            arrival[receiver] = time + delay
            heapq.heappush(heap, (arrival[receiver], receiver))

last = max(arrival[1:])                       # every computer has the signal when the LAST one gets it
print(last if last < INF else -1)
