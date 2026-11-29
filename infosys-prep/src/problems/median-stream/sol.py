import sys
import heapq


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    low = []     # the smaller half, as a max-heap: stored as NEGATIVE numbers, because heapq always gives the smallest
    high = []    # the bigger half, as a min-heap
    out = []
    for t in range(n):
        x = int(data[1 + t])
        if not low or x <= -low[0]:
            heapq.heappush(low, -x)                    # x belongs to the smaller half
        else:
            heapq.heappush(high, x)                    # x belongs to the bigger half
        # keep the sizes balanced: low may hold one more number than high, never fewer
        if len(low) > len(high) + 1:
            heapq.heappush(high, -heapq.heappop(low))
        elif len(high) > len(low):
            heapq.heappush(low, -heapq.heappop(high))

        if len(low) > len(high):
            median = float(-low[0])                    # odd count: the middle number is the top of low
        else:
            median = (-low[0] + high[0]) / 2           # even count: the average of the two middle numbers
        out.append(f"{median:.1f}")

    print(' '.join(out))


main()
