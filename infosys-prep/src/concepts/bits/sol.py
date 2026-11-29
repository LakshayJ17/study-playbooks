import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    nums = list(map(int, data[1:1 + n]))

    out = []
    total_xor = 0
    for x in nums:
        binary = bin(x)[2:]                 # bin(5) is '0b101'; drop the '0b'

        ones = 0                            # count set bits by switching off the lowest 1 each time
        y = x
        while y > 0:
            y &= y - 1
            ones += 1

        power_of_two = x > 0 and (x & (x - 1)) == 0   # exactly one switch on
        out.append(f"{x} {binary} {ones} {'YES' if power_of_two else 'NO'}")
        total_xor ^= x                      # equal numbers cancel each other

    out.append(f"XOR {total_xor}")
    print('\n'.join(out))


main()
