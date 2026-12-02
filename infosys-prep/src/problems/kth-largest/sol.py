import heapq

n, k = map(int, input().split())             # n = how many numbers; we want the k-th biggest
numbers = list(map(int, input().split()))

heap = []                          # the k biggest numbers seen so far; heap[0] is the smallest of them
for number in numbers:
    heapq.heappush(heap, number)
    if len(heap) > k:              # one too many: throw away the smallest, it cannot be in the top k
        heapq.heappop(heap)

print(heap[0])                     # the smallest of the k biggest numbers is the k-th biggest
