import sys


def largest(h):
    # the largest rectangle in the histogram h: the same method as the Histogram problem
    n = len(h)
    left = [-1] * n                   # left[i] = index of the nearest SHORTER bar on the left (-1 if none)
    stack = []                        # indexes; their heights grow from bottom to top
    for i in range(n):
        while stack and h[stack[-1]] >= h[i]:
            stack.pop()
        if stack:
            left[i] = stack[-1]
        stack.append(i)
    right = [n] * n                   # right[i] = index of the nearest SHORTER bar on the right (n if none)
    stack = []
    for i in range(n - 1, -1, -1):
        while stack and h[stack[-1]] >= h[i]:
            stack.pop()
        if stack:
            right[i] = stack[-1]
        stack.append(i)
    best = 0
    for i in range(n):
        width = right[i] - left[i] - 1    # the bars strictly between the two shorter bars
        best = max(best, h[i] * width)    # bar i is the shortest bar of this rectangle
    return best


def main():
    data = sys.stdin.read().split()
    R, C = int(data[0]), int(data[1])
    h = [0] * C                       # h[c] = unbroken 1s in column c, counting up from the current row
    best = 0
    for r in range(R):
        row = data[2 + r * C: 2 + (r + 1) * C]
        for c in range(C):
            h[c] = h[c] + 1 if row[c] == '1' else 0   # a 0 breaks the column, so its bar drops to 0
        best = max(best, largest(h))  # the best rectangle whose bottom edge is this row
    print(best)


main()
