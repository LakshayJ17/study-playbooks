n = int(input())                          # n = how many numbers
# the numbers (when n = 0 there is no second line, so we do not read it)
nums = list(map(int, input().split())) if n > 0 else []

path = []      # the numbers taken so far on the current route
subsets = []   # every finished subset, as text like "{1 2}"


def solve(i):
    """Decide the number at position i (take it or leave it), then all the numbers after it."""
    if i == n:                            # base case: every number has been decided
        subsets.append('{' + ' '.join(map(str, path)) + '}')
        return
    path.append(nums[i])                  # choice 1: take nums[i]
    solve(i + 1)                          # explore everything after this choice
    path.pop()                            # undo the choice (the backtrack)
    solve(i + 1)                          # choice 2: leave nums[i] out


solve(0)
print('\n'.join(subsets))
