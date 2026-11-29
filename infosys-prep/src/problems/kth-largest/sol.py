import sys
import heapq


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = list(map(int, data[2:2 + n]))

    heap = []                          # the k biggest numbers seen so far; heap[0] is the smallest of them
    for x in a:
        heapq.heappush(heap, x)
        if len(heap) > k:              # one too many: throw away the smallest, it cannot be in the top k
            heapq.heappop(heap)

    print(heap[0])                     # the smallest of the k biggest numbers is the k-th biggest


main()
