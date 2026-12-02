# Shortest Round Trip (TSP)
#
# Input:
#   line 1: n   (n = how many cities)
#   next n lines: n costs each
#     row i is cost[i][0] .. cost[i][n-1]
#     cost[i][j] = travel from city i to j
# Output:
#   the cheapest total cost to start at
#   city 0, visit every city exactly once
#   and come back to city 0
#
# Limits: 1 <= n <= 15, 0 <= cost <= 10^9
#         cost[i][j] may differ from cost[j][i]
#
# Sample input:
#   4
#   0 2 9 10
#   2 0 6 4
#   9 6 0 3
#   10 4 3 0
# Sample output:
#   18


def solve(n, cost):
    # Write your logic here and return the answer.
    # your code here

    return 0


n = int(input())
cost = []
for i in range(n):
    cost.append(list(map(int, input().split())))

print(solve(n, cost))
