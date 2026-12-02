n = int(input())                             # n = how many numbers
numbers = list(map(int, input().split()))

leaders = [numbers[n - 1]]        # the last number has nothing to its right, so it is always a leader
biggest = numbers[n - 1]          # the biggest number to the right of position i (so far)
for i in range(n - 2, -1, -1):            # walk from the second-last position down to position 0
    if numbers[i] > biggest:              # bigger than everything to its right: a leader
        leaders.append(numbers[i])
        biggest = numbers[i]              # it is also the new biggest for the positions further left

leaders.reverse()                 # we found them right to left; print them in the row's order
print(' '.join(map(str, leaders)))
