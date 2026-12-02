n = int(input())                             # n = how many numbers
numbers = list(map(int, input().split()))

# (left & right) * 2 < (left | right) holds exactly when left and right have different highest bits.
# So a valid chain is one where the bit length strictly increases.
best = [0] * 64          # best[bits] = longest chain so far that ends with a number of this bit length

for number in numbers:
    bits = number.bit_length()               # how many binary digits: 12 (1100) -> 4, 2 -> 2, 0 -> 0
    chain = 1 + max(best[:bits], default=0)  # extend the best chain that ends with a smaller bit length
    best[bits] = max(best[bits], chain)

print(max(best))
