import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    h = list(map(int, data[1:1 + n]))

    stack = []    # indexes of walls still waiting for a taller wall on their right (heights go down)
    water = 0
    for i in range(n):
        # wall i is taller than the top of the stack: it closes a dip, fill it one layer at a time
        while stack and h[i] > h[stack[-1]]:
            bottom = stack.pop()                       # the floor of this layer
            if not stack:
                break                                  # no wall on the left: the water spills out
            left = stack[-1]                           # the wall on the left of the dip
            width = i - left - 1                       # spots between the two walls
            level = min(h[left], h[i]) - h[bottom]     # how tall this layer of water is
            water += width * level
        stack.append(i)

    print(water)


main()
