brackets = input().strip()           # the string of brackets, for example {()[()]}

# partner[closer] = the opener that this closer needs
partner = {')': '(', ']': '[', '}': '{'}
stack = []                           # openers still waiting for their partner (top = stack[-1])
balanced = True

for bracket in brackets:
    if bracket in '([{':
        stack.append(bracket)        # opener: wait on the stack
    elif not stack or stack[-1] != partner[bracket]:
        balanced = False             # closer, but nobody is waiting, or the wrong opener is on top
        break
    else:
        stack.pop()                  # closer matches the newest waiting opener: this pair is done

if stack:
    balanced = False                 # an opener still on the stack was never closed

print("YES" if balanced else "NO")
