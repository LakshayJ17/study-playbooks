def best_in(numbers, start, end):
    """Best total of a block inside positions start..end."""
    if start == end:
        return numbers[start]
    mid = (start + end) // 2

    # best block that crosses the middle: best part ending at mid + best part starting at mid + 1
    total, left = 0, numbers[mid]
    for i in range(mid, start - 1, -1):
        total += numbers[i]
        left = max(left, total)
    total, right = 0, numbers[mid + 1]
    for i in range(mid + 1, end + 1):
        total += numbers[i]
        right = max(right, total)

    # the best block lies wholly in the left half, wholly in the right half, or crosses the middle
    return max(best_in(numbers, start, mid), best_in(numbers, mid + 1, end), left + right)


n = int(input())                             # n = how many numbers
numbers = list(map(int, input().split()))
print(best_in(numbers, 0, n - 1))
