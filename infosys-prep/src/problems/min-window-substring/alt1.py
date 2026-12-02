def first_window(text, target, size):
    # the start of the leftmost window of this size that covers target, or -1 if there is none
    wanted = {}                           # wanted[letter] = how many more copies the window still needs
    for letter in target:
        wanted[letter] = wanted.get(letter, 0) + 1
    missing = len(target)
    for right in range(len(text)):
        letter = text[right]              # comes in
        if wanted.get(letter, 0) > 0:
            missing -= 1
        wanted[letter] = wanted.get(letter, 0) - 1
        if right >= size:                 # keep exactly `size` letters: text[right - size] leaves
            leaving = text[right - size]
            wanted[leaving] += 1
            if wanted[leaving] > 0:
                missing += 1
        if right >= size - 1 and missing == 0:
            return right - size + 1
    return -1


text = input().strip()
target = input().strip()

# if a window of some size works, every bigger size works too, so binary search the smallest size
low, high = len(target), len(text)
if low > high or first_window(text, target, high) == -1:
    print(-1)
else:
    while low < high:
        mid = (low + high) // 2
        if first_window(text, target, mid) != -1:
            high = mid                    # mid is enough: the answer is mid or smaller
        else:
            low = mid + 1                 # mid is too short
    start = first_window(text, target, low)
    print(text[start:start + low])
