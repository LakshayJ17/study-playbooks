def hours_needed(pages, speed):
    # Each hour she reads from one chapter only, so every chapter takes (its pages / speed) hours, rounded UP.
    total = 0
    for chapter in pages:                     # chapter = the pages in one chapter
        total += (chapter + speed - 1) // speed   # division rounded up, using whole numbers only
    return total


n, hours = map(int, input().split())          # n = how many chapters, hours = the hours she has
pages = list(map(int, input().split()))       # the pages in each chapter

low, high = 1, max(pages)                     # speed max(pages) always works: 1 hour per chapter
answer = high
while low <= high:
    mid = (low + high) // 2                   # the speed we try now
    if hours_needed(pages, mid) <= hours:
        answer = mid                          # mid is fast enough; remember it and try a slower speed
        high = mid - 1
    else:
        low = mid + 1                         # too slow; every slower speed fails too

print(answer)
