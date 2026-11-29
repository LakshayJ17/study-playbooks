import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = list(map(int, data[1:1 + n]))

    # same votes as the main code: element i can stay only if the mountain starts at c = a[i] - dist
    votes = sorted(a[i] - min(i, n - 1 - i) for i in range(n))   # equal votes now sit side by side

    best = 0      # the longest run of equal votes
    run = 0       # length of the run that ends at votes[i]
    for i in range(n):
        if i > 0 and votes[i] == votes[i - 1]:
            run += 1          # same c as the one before: the run grows
        else:
            run = 1           # a new c starts a new run
        best = max(best, run)

    print(n - best)


main()
