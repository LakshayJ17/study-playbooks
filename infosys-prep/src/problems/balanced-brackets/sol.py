import sys


def main():
    data = sys.stdin.read().split()
    s = data[0] if data else ""

    # each closing bracket and the opening bracket it needs
    partner = {')': '(', ']': '[', '}': '{'}
    stack = []                       # openers still waiting for their partner

    for ch in s:
        if ch in '([{':
            stack.append(ch)         # opener: wait on the stack
        else:
            # closer: it must match the most recent opener that is still waiting
            if not stack or stack[-1] != partner[ch]:
                print("NO")          # nobody is waiting, or the wrong one is on top
                return
            stack.pop()              # a matched pair: this opener is done

    # an opener still on the stack was never closed
    print("YES" if not stack else "NO")


main()
