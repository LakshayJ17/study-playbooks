import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = list(map(int, data[1:1 + n]))

    total = sum(a)
    if total % 2 == 1:
        print("No")                   # an odd total cannot be cut into two equal whole halves
        return
    target = total // 2

    # bit s of bits is 1 when some of the numbers seen so far add up to exactly s
    bits = 1                          # only bit 0 is set: pick nothing, sum 0
    for x in a:
        # shifting left by x adds x to every sum we can already make; OR keeps the old sums too
        bits = bits | (bits << x)

    print("Yes" if (bits >> target) & 1 else "No")


main()
