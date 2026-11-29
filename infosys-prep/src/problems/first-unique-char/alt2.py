import sys
from collections import deque


def main():
    s = sys.stdin.read().split()[0]

    count = {}
    queue = deque()   # characters in the order they first appeared; the front is the answer so far
    for ch in s:
        count[ch] = count.get(ch, 0) + 1
        if count[ch] == 1:
            queue.append(ch)   # new character: it may be the answer later
        # the front has repeated since it joined: it can never be the answer, drop it
        while queue and count[queue[0]] > 1:
            queue.popleft()

    print(queue[0] if queue else -1)


main()
