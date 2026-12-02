from collections import deque

word = input().strip()

count = {}
queue = deque()                         # characters in the order they first appeared; the front is the answer so far
for letter in word:
    count[letter] = count.get(letter, 0) + 1
    if count[letter] == 1:
        queue.append(letter)            # new character: it may be the answer later
    # the front has repeated since it joined: it can never be the answer, drop it
    while queue and count[queue[0]] > 1:
        queue.popleft()

print(queue[0] if queue else -1)
