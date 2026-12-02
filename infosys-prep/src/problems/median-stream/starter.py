# Median of a Stream
#
# Input:
#   line 1: n   (how many numbers arrive)
#   line 2: the n numbers,
#           in arrival order
# Output:
#   after each number, the median so far,
#   with one decimal (5.0, 7.5), all on one
#   line, separated by spaces
#
# Limits: n <= 10^5, |number| <= 10^9
#
# Sample input:
#   6
#   5 10 1 3 8 2
# Sample output:
#   5.0 7.5 5.0 4.0 5.0 4.0


def solve(n, numbers):
    # Write your logic here and return the answer.
    # Return the n medians as a list; the last
    # line prints each with one decimal.
    # your code here

    return []


n = int(input())
numbers = list(map(int, input().split()))

medians = solve(n, numbers)
print(' '.join(f"{median:.1f}" for median in medians))
