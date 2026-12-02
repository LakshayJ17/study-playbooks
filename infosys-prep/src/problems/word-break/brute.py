# Brute force: try every dictionary word as the next piece, with no memory
import sys


def main():
    data = sys.stdin.read().split()
    s = data[0]
    n = int(data[1])
    words = data[2:2 + n]
    m = len(s)

    def can(start):
        # can the letters from place `start` to the end be cut into words?
        if start == m:
            return True                   # nothing left: the cutting worked
        for w in words:
            if s.startswith(w, start) and can(start + len(w)):
                return True               # w fits here, and the rest can be cut too
        return False                      # no word works from here

    print("Yes" if can(0) else "No")


main()
