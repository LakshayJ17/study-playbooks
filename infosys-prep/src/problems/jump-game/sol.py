n = int(input())                              # n = how many positions
max_jump = list(map(int, input().split()))    # max_jump[i] = the longest jump allowed from position i

jumps = 0          # jumps taken so far
end = 0            # the farthest position we can reach with `jumps` jumps
far = 0            # the farthest position we can reach with one jump more
stuck = False
for i in range(n - 1):                  # we never need to jump from the last position
    far = max(far, i + max_jump[i])     # from position i we can land anywhere up to i + max_jump[i]
    if i == end:                        # we have looked at every position reachable with `jumps` jumps
        if far <= i:                    # and none of them gets us past i: we are stuck
            stuck = True
            break
        jumps += 1                      # one more jump ...
        end = far                       # ... reaches every position up to far
        if end >= n - 1:                # the last position is now within reach
            break

print(-1 if stuck else jumps)
