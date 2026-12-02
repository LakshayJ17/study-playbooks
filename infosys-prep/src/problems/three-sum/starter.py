# Three Numbers That Add Up to Zero
#
# Input:
#   line 1: n   (n = how many numbers)
#   line 2: the n numbers
# Output:
#   line 1: how many triplets of three
#           different positions add up to 0
#           (the same three values count once)
#   then one triplet per line,
#   smallest number first, smallest triplet first
#
# Limits: 3 <= n <= 3000,
#         -10^5 <= each number <= 10^5
#
# Sample input:
#   7
#   0 -2 1 -1 2 -2 3
# Sample output:
#   3
#   -2 -1 3
#   -2 0 2
#   -1 0 1


def solve(n, numbers):
    # Write your logic here and return the answer.
    # Return the triplets [first, second, third] in print order.
    # your code here

    return []


n = int(input())
numbers = list(map(int, input().split()))

triplets = solve(n, numbers)
print(len(triplets))
for triplet in triplets:
    print(triplet[0], triplet[1], triplet[2])
