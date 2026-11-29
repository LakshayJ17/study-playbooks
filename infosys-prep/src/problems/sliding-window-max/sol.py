import sys
from collections import deque


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = list(map(int, data[2:2 + n]))

    dq = deque()    # indexes; their values a[dq[0]] > a[dq[1]] > ... so the biggest is at the front
    out = []
    for i in range(n):
        if dq and dq[0] <= i - k:
            dq.popleft()                # the front index has slid out of the window a[i-k+1 .. i]
        while dq and a[dq[-1]] <= a[i]:
            dq.pop()                    # a smaller (or equal) number before a[i] can never be a maximum again
        dq.append(i)
        if i >= k - 1:
            out.append(a[dq[0]])        # the window is full: its maximum sits at the front

    print(' '.join(map(str, out)))


main()
