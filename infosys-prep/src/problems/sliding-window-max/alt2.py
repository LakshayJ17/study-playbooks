import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = list(map(int, data[2:2 + n]))

    # cut a into blocks of k: places 0..k-1, k..2k-1, ...
    pre = [0] * n       # pre[i] = max from the start of i's block up to i
    for i in range(n):
        pre[i] = a[i] if i % k == 0 else max(pre[i - 1], a[i])
    suf = [0] * n       # suf[i] = max from i up to the end of i's block
    for i in range(n - 1, -1, -1):
        suf[i] = a[i] if (i == n - 1 or (i + 1) % k == 0) else max(suf[i + 1], a[i])

    # the window i .. i+k-1 is the tail of one block plus the head of the next
    out = []
    for i in range(n - k + 1):
        out.append(max(suf[i], pre[i + k - 1]))

    print(' '.join(map(str, out)))


main()
