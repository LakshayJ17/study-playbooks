# Another way: decide each bit on its own. A bit survives only if it is 1 in low
# and stays 1 all the way up to high.
low, high = map(int, input().split())

answer = 0
for position in range(31, -1, -1):       # bit positions 31 down to 0
    bit = 1 << position                  # the value of this bit: 2^position
    if low & bit:
        # counting up from low, this bit stays 1 until block_end (low with every lower bit set to 1)
        block_end = low | (bit - 1)
        if high <= block_end:            # the whole range sits inside that block
            answer |= bit

print(answer)
