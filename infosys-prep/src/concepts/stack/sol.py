brackets = input().strip()               # one line of brackets, like {[()]}

# opener_for[closer] = the opening bracket that this closing bracket must meet
opener_for = {')': '(', ']': '[', '}': '{'}
stack = []                               # openers still waiting for their partner; the top is stack[-1]
balanced = True

for bracket in brackets:
    if bracket in '([{':
        stack.append(bracket)            # opener: wait on the stack for its partner
    else:
        # closer: the most recent opener still waiting must be its partner
        opener = opener_for[bracket]
        if not stack or stack[-1] != opener:
            balanced = False             # nothing to close, or the brackets cross
            break
        stack.pop()                      # a matched pair: remove the opener

if stack:                                # leftover openers were never closed
    balanced = False
print("YES" if balanced else "NO")
