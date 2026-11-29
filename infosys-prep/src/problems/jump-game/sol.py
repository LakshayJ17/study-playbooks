import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = list(map(int, data[1:1 + n]))

    jumps = 0          # jumps taken so far
    end = 0            # the farthest place we can reach with `jumps` jumps
    far = 0            # the farthest place we can reach with one jump more
    for i in range(n - 1):              # we never need to jump from the last place
        far = max(far, i + a[i])        # from place i we can land anywhere up to i + a[i]
        if i == end:                    # we have looked at every place reachable with `jumps` jumps
            if far <= i:                # and none of them gets us past i: we are stuck
                print(-1)
                return
            jumps += 1                  # one more jump ...
            end = far                   # ... reaches every place up to far
            if end >= n - 1:            # the last place is now within reach
                break

    print(jumps)


main()
