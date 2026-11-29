import sys


def main():
    data = sys.stdin.read().split()
    energy = int(data[0])
    n = int(data[1])
    drain = list(map(int, data[2:2 + n]))

    # strongest exercises first: each one removes the most energy
    drain.sort(reverse=True)

    count = 0
    for d in drain:
        for t in range(2):          # each exercise can be done at most twice (t = 0, then t = 1)
            energy -= d
            count += 1
            if energy <= 0:         # tired: done
                print(count)
                return

    print(-1)                       # used everything twice and still not tired


main()
