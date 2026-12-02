# Brute force: keep deleting side-by-side pairs (), [] and {}; balanced means nothing is left
brackets = input().strip()

while True:
    shorter = brackets.replace("()", "").replace("[]", "").replace("{}", "")
    if shorter == brackets:
        break                        # nothing was deleted in this round: stop
    brackets = shorter

# a balanced string shrinks to nothing
print("YES" if brackets == "" else "NO")
