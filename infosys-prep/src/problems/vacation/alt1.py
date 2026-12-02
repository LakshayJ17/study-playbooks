# n = how many days (numbered 1 to n), m = how many busy days are listed,
# cancels = how many busy days we may cancel (at most)
n, m, cancels = map(int, input().split())
days = list(map(int, input().split()))       # the busy days, as given (any order, may repeat)

is_busy = [False] * (n + 1)     # is_busy[day] is True when that day is busy
for day in days:
    is_busy[day] = True         # a repeated day is simply marked again

best = 0
left = 1                        # the window is the days left .. right
used = 0                        # cancellations needed inside the window
for right in range(1, n + 1):
    if is_busy[right]:
        used += 1               # this busy day must be cancelled to keep the run going
    while used > cancels:       # too many: drop days from the left until we are back within the limit
        if is_busy[left]:
            used -= 1
        left += 1
    best = max(best, right - left + 1)

print(best)
