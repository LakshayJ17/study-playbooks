import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    h = list(map(int, data[1:1 + n]))

    best = 0
    stack = []                         # indexes; their heights grow from bottom to top
    for i in range(n + 1):
        cur = h[i] if i < n else 0     # a pretend bar of height 0 after the end pops every bar left
        while stack and h[stack[-1]] >= cur:
            top = stack.pop()          # bar top is the shortest bar of the rectangle we measure now
            # bar i stops it on the right; the new top of the stack stops it on the left (-1 if none)
            left = stack[-1] if stack else -1
            width = i - left - 1       # the bars strictly between the two
            area = h[top] * width
            if area > best:
                best = area
        stack.append(i)

    print(best)


main()
