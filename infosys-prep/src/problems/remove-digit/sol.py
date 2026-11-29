import sys


def main():
    data = sys.stdin.read().split()
    num, d = data[0], data[1]

    remove_at = -1
    for i in range(len(num)):
        if num[i] == d:
            remove_at = i                        # remember the latest d seen
            if i + 1 < len(num) and num[i + 1] > d:
                break                            # a bigger digit moves up: best possible

    print(num[:remove_at] + num[remove_at + 1:])


main()
