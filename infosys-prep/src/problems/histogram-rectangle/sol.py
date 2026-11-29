import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    h = list(map(int, data[1:1 + n]))

    # left[i] = index of the nearest SHORTER bar on the left of bar i (-1 if none)
    left = [-1] * n
    stack = []                       # indexes; their heights grow from bottom to top
    for i in range(n):
        # a bar that is not shorter than h[i] can never stop bar i, or any bar after it
        while stack and h[stack[-1]] >= h[i]:
            stack.pop()
        if stack:
            left[i] = stack[-1]      # the top is now the nearest shorter bar
        stack.append(i)

    # right[i] = index of the nearest SHORTER bar on the right of bar i (n if none)
    right = [n] * n
    stack = []
    for i in range(n - 1, -1, -1):   # the same walk, starting from the right end
        while stack and h[stack[-1]] >= h[i]:
            stack.pop()
        if stack:
            right[i] = stack[-1]
        stack.append(i)

    best = 0
    for i in range(n):
        width = right[i] - left[i] - 1    # the bars strictly between the two shorter bars
        area = h[i] * width               # bar i is the shortest bar of this rectangle
        if area > best:
            best = area
    print(best)


main()
