import sys


def main():
    line = sys.stdin.readline().rstrip('\n')

    # walk the line from the right by hand, without split()
    out = []
    i = len(line) - 1
    while i >= 0:
        if line[i] == ' ':
            i -= 1                         # a space between words: skip it
            continue
        end = i                            # the last letter of a word
        while i >= 0 and line[i] != ' ':
            i -= 1                         # walk left until the space before the word (or the start)
        out.append(line[i + 1:end + 1])    # the word is line[i+1 .. end]

    print(' '.join(out))


main()
