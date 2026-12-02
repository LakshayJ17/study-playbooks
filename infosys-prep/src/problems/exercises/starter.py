# Minimum Exercises to Get Tired
#
# Input:
#   line 1: energy n   (starting energy,
#           n exercises)
#   line 2: n numbers drain[0] ..
#           drain[n-1]   (energy each
#           exercise removes)
# Output:
#   the fewest exercises to reach energy
#   0 or less, doing each one at most
#   2 times, or -1
#
# Limits: all values from 1 to 10^5
#
# Sample input:
#   6 2
#   1 2
# Sample output:
#   4


def solve(energy, n, drain):
    # Write your logic here and return the answer.
    # your code here

    return 0


energy, n = map(int, input().split())
drain = list(map(int, input().split()))

print(solve(energy, n, drain))
