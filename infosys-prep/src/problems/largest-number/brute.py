# Brute force: try every order of the numbers (n! of them), glue each, keep the biggest.
from itertools import permutations

n = int(input())                   # n = how many numbers
numbers = input().split()          # keep them as strings

best = ""
for order in permutations(numbers):  # every order of the numbers: n! of them
    glued = "".join(order)
    # every order uses the same digits, so all glued strings have the same length:
    # for equal lengths, text order is number order
    if glued > best:
        best = glued

result = best
if result[0] == "0":               # every number was 0
    result = "0"
print(result)
