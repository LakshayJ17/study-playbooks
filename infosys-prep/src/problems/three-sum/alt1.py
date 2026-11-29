import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])

    count = {}                               # value -> how many times it appears
    for v in map(int, data[1:1 + n]):
        count[v] = count.get(v, 0) + 1
    vals = sorted(count)                     # each different value once, smallest first

    found = []
    for p in range(len(vals)):
        x = vals[p]
        for q in range(p, len(vals)):
            y = vals[q]
            z = -x - y                       # the third number is forced: x + y + z = 0
            if z < y:
                break                        # we only build x <= y <= z, and z only shrinks as y grows
            if z not in count:
                continue
            # a value used twice needs two copies, a value used three times needs three
            if x == y == z:
                ok = count[x] >= 3
            elif x == y:
                ok = count[x] >= 2
            elif y == z:
                ok = count[y] >= 2
            else:
                ok = True                    # three different values, one copy each is enough
            if ok:
                found.append((x, y, z))

    lines = [str(len(found))]
    for x, y, z in found:
        lines.append(f"{x} {y} {z}")
    print('\n'.join(lines))


main()
