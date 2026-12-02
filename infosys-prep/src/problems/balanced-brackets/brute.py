import sys


def main():
    data = sys.stdin.read().split()
    s = data[0] if data else ""

    # keep deleting side-by-side pairs (), [] and {} until none is left
    while True:
        shorter = s.replace("()", "").replace("[]", "").replace("{}", "")
        if shorter == s:
            break                    # nothing was deleted in this round: stop
        s = shorter

    # a balanced string shrinks to nothing
    print("YES" if s == "" else "NO")


main()
