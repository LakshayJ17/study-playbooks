import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    starts = sorted(int(data[1 + 2 * i]) for i in range(n))   # all start times, sorted on their own
    ends = sorted(int(data[2 + 2 * i]) for i in range(n))     # all end times, sorted on their own

    out = []
    begin = starts[0]             # where the current block begins
    for i in range(n):
        # the hall is free after ends[i] exactly when the next start comes later
        if i == n - 1 or starts[i + 1] > ends[i]:
            out.append(f"{begin} {ends[i]}")   # close the block at ends[i]
            if i < n - 1:
                begin = starts[i + 1]           # the next block begins here

    print("\n".join(out))


main()
