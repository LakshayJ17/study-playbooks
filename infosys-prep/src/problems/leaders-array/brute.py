# Brute force: for each position, compare its number with every number to its right.
n = int(input())                             # n = how many numbers
numbers = list(map(int, input().split()))

leaders = []
for i in range(n):                    # judge every position, left to right
    is_leader = True
    for j in range(i + 1, n):         # compare with every number to its right
        if numbers[j] >= numbers[i]:  # an equal or bigger number to the right stops it
            is_leader = False
            break
    if is_leader:
        leaders.append(numbers[i])

print(' '.join(map(str, leaders)))    # already in the row's order
