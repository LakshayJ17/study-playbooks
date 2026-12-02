import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = list(map(int, data[1:1 + n]))

    leaders = []
    for i in range(n):                    # judge every place, left to right
        is_leader = True
        for j in range(i + 1, n):         # compare with every number to its right
            if a[j] >= a[i]:              # an equal or bigger number to the right stops it
                is_leader = False
                break
        if is_leader:
            leaders.append(a[i])

    print(' '.join(map(str, leaders)))    # already in the array's order


main()
