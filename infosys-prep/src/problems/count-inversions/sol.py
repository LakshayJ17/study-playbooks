def sort_count(numbers, merged, low, high):
    # sorts numbers[low:high] and returns how many inversions are inside it
    if high - low <= 1:
        return 0                          # 0 or 1 number: nothing can be out of order
    mid = (low + high) // 2
    # inversions inside the left half + inside the right half (both halves come back sorted)
    inversions = sort_count(numbers, merged, low, mid) + sort_count(numbers, merged, mid, high)

    # merge the two sorted halves into 'merged', and count the pairs that cross the middle
    i, j = low, mid                       # i walks the left half, j walks the right half
    slot = low                            # the next free cell of 'merged'
    while i < mid and j < high:
        if numbers[i] <= numbers[j]:
            merged[slot] = numbers[i]     # the left number is not bigger: no inversion here
            i += 1
        else:
            merged[slot] = numbers[j]     # the right number jumps ahead of every left number still waiting
            j += 1
            inversions += mid - i         # numbers[i .. mid-1] are all bigger than it
        slot += 1
    while i < mid:                        # copy what is left of the left half
        merged[slot] = numbers[i]
        i += 1
        slot += 1
    while j < high:                       # copy what is left of the right half
        merged[slot] = numbers[j]
        j += 1
        slot += 1
    numbers[low:high] = merged[low:high]  # numbers[low:high] is now sorted
    return inversions


n = int(input())                          # n = how many numbers
numbers = list(map(int, input().split()))
merged = [0] * n                          # one shared helper list for every merge
print(sort_count(numbers, merged, 0, n))
