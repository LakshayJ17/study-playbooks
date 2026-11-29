import sys


def main():
    data = sys.stdin.read().split()
    energy = int(data[0])
    n = int(data[1])
    drain = list(map(int, data[2:2 + n]))

    top = max(drain)
    cnt = [0] * (top + 1)             # cnt[v] = how many exercises drain exactly v
    for d in drain:
        cnt[d] += 1

    count = 0
    for v in range(top, 0, -1):       # strongest value first, no sorting needed
        uses = 2 * cnt[v]             # each of these exercises can be done twice
        if uses == 0:
            continue
        need = (energy + v - 1) // v  # uses of v that would finish the job (energy / v, rounded up)
        if need <= uses:
            print(count + need)
            return
        energy -= uses * v            # not enough: use them all and move on
        count += uses

    print(-1)                         # used everything twice and still not tired


main()
