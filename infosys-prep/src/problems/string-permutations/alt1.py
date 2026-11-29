import sys


def main():
    data = sys.stdin.read().split()
    s = data[0]
    letters = sorted(s)              # the smallest word: its letters in sorted order
    n = len(letters)
    out = [''.join(letters)]

    while True:
        # step 1: from the right, find the first i with letters[i] < letters[i + 1]
        i = n - 2
        while i >= 0 and letters[i] >= letters[i + 1]:
            i -= 1
        if i < 0:
            break                    # the letters fall all the way: this was the last word
        # step 2: from the right, find the first j with letters[j] > letters[i], and swap them
        j = n - 1
        while letters[j] <= letters[i]:
            j -= 1
        letters[i], letters[j] = letters[j], letters[i]
        # step 3: reverse the part after i, so that part becomes as small as possible
        letters[i + 1:] = letters[i + 1:][::-1]
        out.append(''.join(letters))

    # up to 40,320 lines: join them and write once (many print calls are slow)
    sys.stdout.write('\n'.join(out) + '\n')


main()
