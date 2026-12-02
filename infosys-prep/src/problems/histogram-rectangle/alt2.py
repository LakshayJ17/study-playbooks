n = int(input())                             # n = how many bars
heights = list(map(int, input().split()))

# shortest[level][i] = position of the shortest bar among the 2^level bars that start at position i
shortest = [list(range(n))]
level = 1
while (1 << level) <= n:
    half = 1 << (level - 1)
    row = []
    for i in range(n - (1 << level) + 1):
        left = shortest[level - 1][i]              # shortest bar of the left half
        right = shortest[level - 1][i + half]      # shortest bar of the right half
        row.append(left if heights[left] <= heights[right] else right)
    shortest.append(row)
    level += 1


def shortest_in(start, end):                 # position of the shortest bar in start..end, in two lookups
    level = (end - start + 1).bit_length() - 1     # the largest power of two that fits in the block
    left = shortest[level][start]
    right = shortest[level][end - (1 << level) + 1]
    return left if heights[left] <= heights[right] else right


best = 0
todo = [(0, n - 1)]                          # blocks still to solve (a list, not recursion)
while todo:
    start, end = todo.pop()
    if start > end:
        continue
    lowest = shortest_in(start, end)
    # a rectangle that covers bar lowest is at most heights[lowest] tall, so the best one is the full block
    area = heights[lowest] * (end - start + 1)
    if area > best:
        best = area
    # any other rectangle avoids bar lowest, so it lies wholly on its left or wholly on its right
    todo.append((start, lowest - 1))
    todo.append((lowest + 1, end))

print(best)
