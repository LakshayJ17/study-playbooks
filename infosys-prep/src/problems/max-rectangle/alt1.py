import sys


def main():
    data = sys.stdin.read().split()
    R, C = int(data[0]), int(data[1])
    h = [0] * C          # h[c] = unbroken 1s in column c, counting up from the current row
    start = [0] * C      # start[c] = first column the bar of height h[c] can stretch to
    end = [C] * C        # end[c] = one past the last column it can stretch to
    best = 0
    for r in range(R):
        row = data[2 + r * C: 2 + (r + 1) * C]
        cur_start = 0                        # first column of the current run of 1s in this row
        for c in range(C):
            if row[c] == '1':
                h[c] += 1
                start[c] = max(start[c], cur_start)   # limited by the rows above AND by this row
            else:
                h[c] = 0
                start[c] = 0                 # reset: no bar here, so no limit for the row below
                cur_start = c + 1
        cur_end = C                          # one past the last column of the current run, walking right to left
        for c in range(C - 1, -1, -1):
            if row[c] == '1':
                end[c] = min(end[c], cur_end)
            else:
                end[c] = C
                cur_end = c
        for c in range(C):
            best = max(best, h[c] * (end[c] - start[c]))   # height h[c], stretched from start[c] to end[c]
    print(best)


main()
