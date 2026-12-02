n = int(input())                                  # n = how many numbers
numbers = sorted(map(int, input().split()))       # sort first: the pointers need it, and repeats sit side by side

triplets = []                                     # the different triplets found, smallest first
for i in range(n - 2):                            # i = position of the first number of the triplet
    if i > 0 and numbers[i] == numbers[i - 1]:
        continue                                  # same first number as before: it would find the same triplets
    left, right = i + 1, n - 1                    # the other two numbers come from positions left and right
    while left < right:
        total = numbers[i] + numbers[left] + numbers[right]
        if total < 0:
            left += 1                             # too small: only a bigger middle number can help
        elif total > 0:
            right -= 1                            # too big: only a smaller last number can help
        else:
            triplets.append((numbers[i], numbers[left], numbers[right]))
            left += 1
            right -= 1
            while left < right and numbers[left] == numbers[left - 1]:
                left += 1                         # skip copies of the middle number we just used

lines = [str(len(triplets))]
for triplet in triplets:
    lines.append(f"{triplet[0]} {triplet[1]} {triplet[2]}")
print('\n'.join(lines))                           # one print for all lines (faster than many prints)
