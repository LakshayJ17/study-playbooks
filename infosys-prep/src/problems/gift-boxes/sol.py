n, k = map(int, input().split())          # n = how many gifts, k = how many boxes
gifts = list(map(int, input().split()))   # gifts[i] = the type of gift i (a number)

answer = -1                               # stays -1 if k > n: k boxes cannot all get a gift
if k <= n:
    # most[used][i] = the best total worth for the first i gifts packed into 'used' boxes (-1 = impossible)
    most = [[-1] * (n + 1) for _ in range(k + 1)]
    most[0][0] = 0                        # no gifts in no boxes: worth 0

    for used in range(1, k + 1):
        for i in range(used, n + 1):
            seen = set()                  # types already inside the last box (gifts j .. i-1)
            distinct = 0                  # how many different types the last box holds
            best = -1
            for j in range(i - 1, used - 2, -1):   # the last box starts at gift j; grow it to the left
                if gifts[j] not in seen:
                    seen.add(gifts[j])
                    distinct += 1         # a new type for this box
                if most[used - 1][j] >= 0:          # the first j gifts can fill used - 1 boxes
                    best = max(best, most[used - 1][j] + distinct)
            most[used][i] = best
    answer = most[k][n]

print(answer)
