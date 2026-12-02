n = int(input())                              # n = how many numbers
numbers = list(map(int, input().split()))

count = {}                                    # count[value] = how many times value appears
for number in numbers:
    count[number] = count.get(number, 0) + 1
values = sorted(count)                        # each different value once, smallest first

triplets = []
for i in range(len(values)):
    smallest = values[i]
    for j in range(i, len(values)):
        middle = values[j]
        largest = -smallest - middle          # the third number is forced: the three must add up to 0
        if largest < middle:
            break                             # we only build smallest <= middle <= largest
        if largest not in count:
            continue
        # a value used twice needs two copies, a value used three times needs three
        if smallest == middle == largest:
            enough = count[smallest] >= 3
        elif smallest == middle:
            enough = count[smallest] >= 2
        elif middle == largest:
            enough = count[middle] >= 2
        else:
            enough = True                     # three different values: one copy each is enough
        if enough:
            triplets.append((smallest, middle, largest))

lines = [str(len(triplets))]
for triplet in triplets:
    lines.append(f"{triplet[0]} {triplet[1]} {triplet[2]}")
print('\n'.join(lines))
