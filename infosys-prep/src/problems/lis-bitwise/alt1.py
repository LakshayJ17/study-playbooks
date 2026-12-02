from bisect import bisect_left

n = int(input())                             # n = how many numbers
numbers = list(map(int, input().split()))

# Same key fact as the main code: a valid chain is one whose bit lengths strictly increase.
# So the answer is the longest strictly increasing subsequence of the bit lengths.
tails = []   # tails[k] = smallest bit length that can end a valid chain of length k + 1

for number in numbers:
    bits = number.bit_length()         # e.g. 12 -> 4, 2 -> 2, 0 -> 0
    spot = bisect_left(tails, bits)    # first tail >= bits (an equal bit length cannot come next)
    if spot == len(tails):
        tails.append(bits)             # bits beats every tail: the longest chain grows by 1
    else:
        tails[spot] = bits             # a chain of length spot + 1 can now end lower

print(len(tails))
