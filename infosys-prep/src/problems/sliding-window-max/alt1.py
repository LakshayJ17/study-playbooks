import sys
import heapq


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = list(map(int, data[2:2 + n]))

    heap = []       # (-value, index): Python's heapq keeps the SMALLEST on top, so store -value to get the biggest
    out = []
    for i in range(n):
        heapq.heappush(heap, (-a[i], i))
        if i >= k - 1:
            while heap[0][1] <= i - k:
                heapq.heappop(heap)     # the top is outside the window: throw it away now (lazy removal)
            out.append(-heap[0][0])     # the top is the biggest value still inside the window

    print(' '.join(map(str, out)))


main()
