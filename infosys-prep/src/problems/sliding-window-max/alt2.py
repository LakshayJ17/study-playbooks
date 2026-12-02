# Another way: cut the list into blocks of width; a window = the tail of one block + the head of the next.
n, width = map(int, input().split())          # n = how many numbers, width = how many numbers fit in one window
numbers = list(map(int, input().split()))

# blocks are positions 0..width-1, width..2*width-1, ...
left_max = [0] * n       # left_max[i] = biggest from the start of i's block up to i
for i in range(n):
    left_max[i] = numbers[i] if i % width == 0 else max(left_max[i - 1], numbers[i])
right_max = [0] * n      # right_max[i] = biggest from i up to the end of i's block
for i in range(n - 1, -1, -1):
    right_max[i] = numbers[i] if (i == n - 1 or (i + 1) % width == 0) else max(right_max[i + 1], numbers[i])

# the window i .. i+width-1 is the tail of one block plus the head of the next
answers = []
for i in range(n - width + 1):
    answers.append(max(right_max[i], left_max[i + width - 1]))

print(' '.join(map(str, answers)))
