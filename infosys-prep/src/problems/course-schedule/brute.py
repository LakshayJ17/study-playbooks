# Brute force: in every round, scan all courses and take those whose prerequisites were all taken earlier
n, m = map(int, input().split())
needs = [[] for _ in range(n)]            # needs[course] = the courses that must come before it
for _ in range(m):
    before, after = map(int, input().split())
    needs[after].append(before)

taken = [False] * n                       # taken[course] = the course is already in the order
order = []
possible = True
while len(order) < n:
    # this round: take every course whose prerequisites were all taken in earlier rounds
    this_round = []
    for course in range(n):
        if not taken[course] and all(taken[earlier] for earlier in needs[course]):
            this_round.append(course)
    if not this_round:
        possible = False                  # nobody can start: the rest wait on a cycle
        break
    for course in this_round:
        taken[course] = True              # mark them only after the scan, so this round's courses
    order += this_round                   # do not unlock anything until the next round

if possible:
    print("Yes")
    print(*order)
else:
    print("No")
