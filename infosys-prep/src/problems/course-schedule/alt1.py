import sys

sys.setrecursionlimit(30000)              # a chain of prerequisites can be n = 10^4 calls deep

n, m = map(int, input().split())
needs = [[] for _ in range(n)]            # needs[course] = the prerequisites of this course
for _ in range(m):
    before, after = map(int, input().split())
    needs[after].append(before)           # 'before' must come before 'after'

state = [0] * n                           # 0 = not visited, 1 = on the current path, 2 = finished
level = [0] * n                           # level[course] = the round in which the course can be taken


def visit(course):                        # returns False if a cycle is found
    state[course] = 1
    latest = 0                            # the latest round among this course's prerequisites
    for earlier in needs[course]:
        if state[earlier] == 1:
            return False                  # 'earlier' is still on the current path: we walked in a circle
        if state[earlier] == 0 and not visit(earlier):
            return False
        latest = max(latest, level[earlier])
    level[course] = latest + 1            # one round after its latest prerequisite
    state[course] = 2
    return True


possible = True
for course in range(n):
    if state[course] == 0 and not visit(course):
        possible = False
        break

if possible:
    order = sorted(range(n), key=lambda course: (level[course], course))   # round by round, smaller numbers first
    print("Yes")
    print(*order)
else:
    print("No")
