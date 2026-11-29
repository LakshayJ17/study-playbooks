import sys


def main():
    s = sys.stdin.read().split()[0]

    # one pass: remember where each character first appears, and how often it appears
    first = {}
    count = {}
    for i, ch in enumerate(s):
        if ch not in first:
            first[ch] = i
        count[ch] = count.get(ch, 0) + 1

    # among characters with count 1, the answer is the one that appeared earliest
    best = -1   # position in s of the answer so far (-1 = none yet)
    for ch in count:
        if count[ch] == 1 and (best == -1 or first[ch] < best):
            best = first[ch]

    print(s[best] if best != -1 else -1)


main()
