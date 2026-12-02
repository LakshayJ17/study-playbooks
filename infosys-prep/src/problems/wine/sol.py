n = int(input())                              # n = how many houses
orders = list(map(int, input().split()))      # orders[i] > 0: house i buys that many bottles; < 0: it sells

carry = 0     # bottles the houses so far still need (+) or have spare (-)
work = 0      # total work so far
for order in orders:
    carry += order
    work += abs(carry)   # exactly this many bottles must cross the gap to the right of this house

print(work)
