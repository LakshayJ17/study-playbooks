# Brute force: from every start day, walk right while cancellations last
# n = how many days (numbered 1 to n), m = how many busy days are listed,
# cancels = how many busy days we may cancel (at most)
n, m, cancels = map(int, input().split())
days = list(map(int, input().split()))       # the busy days, as given (any order, may repeat)

is_busy = [False] * (n + 1)          # is_busy[day] is True when that day is busy
for day in days:
    is_busy[day] = True

best = 0
for start in range(1, n + 1):
    used = 0                         # cancellations used in this run
    end = start                      # the run is days start .. end - 1
    while end <= n:
        if is_busy[end]:
            if used == cancels:
                break                # no cancellations left: the run stops here
            used += 1                # cancel this busy day
        end += 1
    best = max(best, end - start)

print(best)
