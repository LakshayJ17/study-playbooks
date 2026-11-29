import sys
import heapq


def main():
    data = sys.stdin.read().split()
    energy = int(data[0])
    n = int(data[1])
    drain = list(map(int, data[2:2 + n]))

    # heapq always hands out the SMALLEST item, so store -d to get the biggest d first
    heap = [-d for d in drain]
    heapq.heapify(heap)               # builds the heap in about n steps, no full sort

    count = 0
    while heap:
        d = -heapq.heappop(heap)      # the strongest exercise that is left
        for t in range(2):            # each exercise can be done at most twice
            energy -= d
            count += 1
            if energy <= 0:           # tired: done
                print(count)
                return

    print(-1)                         # used everything twice and still not tired


main()
