energy, n = map(int, input().split())       # starting energy, n = how many exercises
drains = list(map(int, input().split()))    # drains[i] = the energy exercise i removes

# strongest exercises first: each one removes the most energy
drains.sort(reverse=True)

count = 0                                   # exercises done so far
for drain in drains:
    for use in range(2):                    # each exercise can be done at most twice
        if energy > 0:                      # not tired yet: do it once more
            energy -= drain
            count += 1

if energy <= 0:
    print(count)                            # tired after 'count' exercises
else:
    print(-1)                               # used everything twice and still not tired
