# Three Numbers That Add Up to Zero
#
# Input:
#   line 1: n   (how many numbers)
#   line 2: n numbers a[0] .. a[n-1]
# Output:
#   line 1: how many triplets of three
#           different places add up to 0
#           (the same three values count once)
#   then one triplet per line: x y z
#   with x <= y <= z, smallest triplet first
#
# Limits: 3 <= n <= 3000,
#         |a[i]| <= 10^5
#
# Sample input:
#   7
#   0 -2 1 -1 2 -2 3
# Sample output:
#   3
#   -2 -1 3
#   -2 0 2
#   -1 0 1


def solve(n, a):
    # Write your logic here and return the answer.
    # Return the triplets [x, y, z] in print order.
    # your code here

    return []


n = int(input())
a = list(map(int, input().split()))

ans = solve(n, a)
print(len(ans))
for x, y, z in ans:
    print(x, y, z)
