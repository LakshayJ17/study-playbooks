energy, n = map(int, input().split())
drains = list(map(int, input().split()))

strongest = max(drains)
how_many = [0] * (strongest + 1)            # how_many[value] = how many exercises drain exactly value
for drain in drains:
    how_many[drain] += 1

count = 0
answer = -1                                 # stays -1 if we never get tired
for value in range(strongest, 0, -1):       # strongest value first, no sorting needed
    uses = 2 * how_many[value]              # each of these exercises can be done twice
    if uses == 0:
        continue
    enough = (energy + value - 1) // value  # uses of this value that would finish the job (energy / value, rounded up)
    if enough <= uses:
        answer = count + enough             # tired part-way through this value
        break
    energy -= uses * value                  # not enough: use them all and move on
    count += uses

print(answer)
