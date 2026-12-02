import heapq

energy, n = map(int, input().split())
drains = list(map(int, input().split()))

# heapq always hands out the SMALLEST item, so store -drain to get the biggest drain first
heap = [-drain for drain in drains]
heapq.heapify(heap)                         # builds the heap in about n steps, no full sort

count = 0
while heap and energy > 0:
    drain = -heapq.heappop(heap)            # the strongest exercise that is left
    for use in range(2):                    # each exercise can be done at most twice
        if energy > 0:                      # not tired yet: do it once more
            energy -= drain
            count += 1

print(count if energy <= 0 else -1)         # -1: used everything twice and still not tired
