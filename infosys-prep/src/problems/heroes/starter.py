# Heroes vs Villains
#
# Input:
#   line 1: n m h   (n villains, m heroes,
#           each hero starts with health h)
#   line 2: n numbers villains[0] ..
#           villains[n-1]   (their health)
# Output:
#   the fewest villains to remove from the
#   front so that the heroes, fighting in
#   order, kill every villain
#
# Limits: n, m up to 2 * 10^5,
#         h up to 10^9
#
# Sample input:
#   4 4 3
#   3 1 3 3
# Sample output:
#   0


def solve(n, m, h, villains):
    # Write your logic here and return the answer.
    # your code here

    return 0


n, m, h = map(int, input().split())
villains = list(map(int, input().split()))

print(solve(n, m, h, villains))
