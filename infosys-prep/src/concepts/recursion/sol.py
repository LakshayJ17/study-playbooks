import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    nums = list(map(int, data[1:1 + n]))

    path = []   # numbers chosen on the current route
    out = []    # finished subsets, as text

    def solve(i):
        # base case: every number has been decided
        if i == n:
            out.append('{' + ' '.join(map(str, path)) + '}')
            return
        path.append(nums[i])   # choice 1: take nums[i]
        solve(i + 1)           # explore everything after this choice
        path.pop()             # undo the choice (the backtrack)
        solve(i + 1)           # choice 2: leave nums[i]

    solve(0)
    print('\n'.join(out))


main()
