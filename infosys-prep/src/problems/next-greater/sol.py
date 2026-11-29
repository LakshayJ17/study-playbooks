import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = list(map(int, data[1:1 + n]))

    ans = [-1] * n       # -1 until someone bigger shows up
    stack = []           # indexes still waiting for a bigger number
    for i in range(n):
        # a[i] answers every smaller number waiting on top of the stack
        while stack and a[stack[-1]] < a[i]:
            ans[stack.pop()] = a[i]
        stack.append(i)  # now a[i] waits for its own answer

    print(' '.join(map(str, ans)))


main()
