# Another way: decide each bit on its own. A bit survives only if it is 1 in L and stays 1 all the way up to R.
import sys


def main():
    data = sys.stdin.read().split()
    L, R = int(data[0]), int(data[1])

    ans = 0
    for b in range(31, -1, -1):          # bits 31 down to 0
        bit = 1 << b                     # 2^b
        if L & bit:
            # counting up from L, this bit stays 1 until block_end (L with every lower bit set to 1)
            block_end = L | (bit - 1)
            if R <= block_end:           # the whole range sits inside that block
                ans |= bit

    print(ans)


main()
