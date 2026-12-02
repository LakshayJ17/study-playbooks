from collections import deque

text = input().strip()            # the long word with no spaces
n = int(input())                  # n = how many dictionary words
words = input().split()

m = len(text)                     # m = how many letters in text
# positions 0..m are stops; a word that starts at stop i lets us jump to stop i + len(word)
reached = [False] * (m + 1)       # reached[i] = True once we know stop i can be reached
reached[0] = True
queue = deque([0])                # stops waiting to be explored, oldest first
answer = "No"
while queue:
    i = queue.popleft()
    if i == m:
        answer = "Yes"            # we jumped exactly to the end of text
        break
    for word in words:
        after = i + len(word)     # the stop after this word
        if after <= m and not reached[after] and text.startswith(word, i):
            reached[after] = True # mark at once, so each stop joins the queue only once
            queue.append(after)

print(answer)
