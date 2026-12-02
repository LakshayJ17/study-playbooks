from collections import deque

n, width = map(int, input().split())          # n = how many numbers, width = how many numbers fit in one window
numbers = list(map(int, input().split()))

# candidates: positions that may still be the biggest of some window.
# Their values fall from front to back, so the biggest of the window is always at the front.
candidates = deque()
answers = []
for i in range(n):                            # the window is now positions i - width + 1 .. i
    if candidates and candidates[0] <= i - width:
        candidates.popleft()                  # the front position has slid out of the window
    while candidates and numbers[candidates[-1]] <= numbers[i]:
        candidates.pop()                      # a smaller (or equal) number before this one can never be the biggest again
    candidates.append(i)
    if i >= width - 1:
        answers.append(numbers[candidates[0]])    # the window is full: its biggest sits at the front

print(' '.join(map(str, answers)))
