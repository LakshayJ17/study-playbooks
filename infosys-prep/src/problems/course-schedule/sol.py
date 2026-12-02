n, m = map(int, input().split())          # n = how many courses (numbered 0 .. n-1), m = how many pairs

unlocks = [[] for _ in range(n)]          # unlocks[course] = the courses that need this course first
missing = [0] * n                         # missing[course] = how many of its prerequisites are not finished yet
for _ in range(m):
    before, after = map(int, input().split())   # finish 'before' first, then 'after'
    unlocks[before].append(after)
    missing[after] += 1

# round 1: every course that needs nothing
ready = [course for course in range(n) if missing[course] == 0]
order = []
while ready:
    ready.sort()                          # inside one round, smaller numbers first
    next_ready = []
    for course in ready:
        order.append(course)              # finish this course
        for later in unlocks[course]:     # 'later' needs this course
            missing[later] -= 1           # one of its prerequisites is now done
            if missing[later] == 0:
                next_ready.append(later)  # nothing is missing any more: it joins the next round
    ready = next_ready

if len(order) == n:
    print("Yes")
    print(*order)                         # the courses separated by spaces
else:
    print("No")                           # the courses left out sit in a cycle, or wait for one
