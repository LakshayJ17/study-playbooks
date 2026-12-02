# Brute force: delete each copy of digit in turn and keep the biggest result
number, digit = input().split()

best = ""
for i in range(len(number)):
    if number[i] == digit:
        candidate = number[:i] + number[i + 1:]    # number without position i
        # all candidates have the same length, so comparing them as strings is fair
        if candidate > best:
            best = candidate

print(best)
