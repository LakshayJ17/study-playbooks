import sys


def main():
    data = sys.stdin.read().split()
    s = data[0] if data else ""

    # each closing bracket and the opening bracket it needs
    partner = {')': '(', ']': '[', '}': '{'}
    stack = []

    for ch in s:
        if ch in '([{':
            stack.append(ch)                 # opener: wait on the stack for its partner
        else:
            # closer: the most recent unclosed opener must be its partner
            need = partner[ch]               # the opener this closer needs
            if not stack or stack[-1] != need:
                print("NO")
                return
            stack.pop()                      # matched pair, remove the opener

    # leftover openers were never closed
    print("YES" if not stack else "NO")


main()
