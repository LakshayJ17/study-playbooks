# Minimum Exercises to Get Tired
#
# Input:
#   line 1: energy n   (starting energy,
#           n = how many exercises)
#   line 2: the n drains (the energy
#           each exercise removes)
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


def solve(energy, n, drains):
    # Write your logic here and return the answer.
    # your code here

    return 0


energy, n = map(int, input().split())
drains = list(map(int, input().split()))

print(solve(energy, n, drains))
