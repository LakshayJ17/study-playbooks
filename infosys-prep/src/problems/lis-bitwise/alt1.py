import sys
from bisect import bisect_left


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = list(map(int, data[1:1 + n]))

    # Same key fact as the main code: a valid chain is one whose bit lengths strictly increase.
    # So the answer is the longest strictly increasing subsequence of the bit lengths.
    tails = []   # tails[k] = smallest bit length that can end a valid chain of length k + 1

    for x in a:
        L = x.bit_length()             # e.g. 12 -> 4, 2 -> 2, 0 -> 0
        pos = bisect_left(tails, L)    # first tail >= L (an equal L cannot come next)
        if pos == len(tails):
            tails.append(L)            # L beats every tail: the longest chain grows by 1
        else:
            tails[pos] = L             # a chain of length pos + 1 can now end lower

    print(len(tails))


main()
