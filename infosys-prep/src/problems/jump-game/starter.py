# Minimum Jumps to the End
#
# Input:
#   line 1: n   (how many positions)
#   line 2: n numbers max_jump[0] ..
#           max_jump[n-1] (from position i
#           you may jump 1 to max_jump[i]
#           positions forward)
# Output:
#   the fewest jumps from position 0 to
#   position n-1, or -1 if you cannot
#   (0 when n = 1)
#
# Limits: 1 <= n <= 10^5,
#         0 <= max_jump[i] <= 10^5
#
# Sample input:
#   7
#   2 3 1 1 2 0 1
# Sample output:
#   3


def solve(n, max_jump):
    # Write your logic here and return the answer.
    # your code here

    return 0


n = int(input())
max_jump = list(map(int, input().split()))

print(solve(n, max_jump))
