import sys
from collections import deque


def main():
    data = sys.stdin.read().split()
    s = data[0]
    n = int(data[1])
    words = data[2:2 + n]

    m = len(s)
    # positions 0..m are stops; a word that starts at stop i lets us jump to stop i + len(word)
    seen = [False] * (m + 1)      # seen[i] = True once we know stop i can be reached
    seen[0] = True
    queue = deque([0])
    while queue:
        i = queue.popleft()
        if i == m:
            print("Yes")          # we jumped exactly to the end of s
            return
        for w in words:
            k = i + len(w)        # the stop after this word
            if k <= m and not seen[k] and s.startswith(w, i):
                seen[k] = True    # mark at once, so each stop joins the queue only once
                queue.append(k)
    print("No")


main()
