# Pairs with a Target Sum
#
# Input:
#   line 1: n target   (n = how many cards)
#   line 2: the n card values
# Output:
#   how many pairs of cards add up
#   to exactly target
#
# Limits: n <= 10^5, card <= 10^9,
#         target <= 2 * 10^9
#
# Sample input:
#   6 10
#   4 6 5 5 6 3
# Sample output:
#   3


def solve(n, target, cards):
    # Write your logic here and return the answer.
    # your code here

    return 0


n, target = map(int, input().split())
cards = list(map(int, input().split()))

print(solve(n, target, cards))
