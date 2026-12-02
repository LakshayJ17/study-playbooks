line = input()                                # the whole line, spaces and signs included

left, right = 0, len(line) - 1                # one position at each end
answer = "YES"
while left < right:
    if not line[left].isalnum():
        left += 1                             # a space or a sign on the left: skip it
    elif not line[right].isalnum():
        right -= 1                            # a space or a sign on the right: skip it
    elif line[left].lower() != line[right].lower():
        answer = "NO"                         # two real characters that differ: not a palindrome
        break
    else:
        left += 1                             # this pair matches: move both inwards
        right -= 1

print(answer)
