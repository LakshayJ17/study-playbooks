import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = list(map(int, data[1:1 + n]))

    # Boyer-Moore voting: a different value cancels one vote of the candidate
    candidate, votes = -1, 0
    for x in a:
        if votes == 0:
            candidate = x               # nobody is ahead: x becomes the candidate
        if x == candidate:
            votes += 1
        else:
            votes -= 1

    # the vote only finds the majority IF there is one, so count the candidate to be sure
    total = 0
    for x in a:
        if x == candidate:
            total += 1
    print(candidate if total > n // 2 else -1)


main()
