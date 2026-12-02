# Another way: one running total. Add at even positions, subtract at odd ones (the sign flips every step).
n = int(input())                              # n = how many numbers
numbers = list(map(int, input().split()))

difference = 0                                # even_sum - odd_sum, kept in one total
sign = 1                                      # +1 at even positions (0, 2, 4, ...), -1 at odd positions (1, 3, 5, ...)
for number in numbers:
    difference += sign * number
    sign = -sign                              # the next position is the other kind (even <-> odd)

print(difference)
