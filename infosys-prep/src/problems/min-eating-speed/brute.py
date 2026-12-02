# Brute force: try speeds 1, 2, 3, ... until the hours needed fit


def hours_needed(pages, speed):
    # every chapter takes (its pages / speed) hours, rounded up
    total = 0
    for chapter in pages:
        total += (chapter + speed - 1) // speed
    return total


n, hours = map(int, input().split())          # n = how many chapters, hours = the hours she has
pages = list(map(int, input().split()))

speed = 1
while hours_needed(pages, speed) > hours:     # try speeds 1, 2, 3, ... until one fits
    speed += 1
print(speed)
