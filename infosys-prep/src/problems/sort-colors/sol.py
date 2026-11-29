import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = list(map(int, data[1:1 + n]))

    # a[0 .. lo-1] are 0s, a[lo .. mid-1] are 1s, a[mid .. hi] are not looked at yet, a[hi+1 .. n-1] are 2s
    lo, mid, hi = 0, 0, n - 1
    while mid <= hi:
        if a[mid] == 0:
            a[lo], a[mid] = a[mid], a[lo]   # send the 0 to the end of the 0 zone
            lo += 1
            mid += 1
        elif a[mid] == 1:
            mid += 1                        # a 1 is already in the right zone
        else:
            a[mid], a[hi] = a[hi], a[mid]   # send the 2 to the front of the 2 zone
            hi -= 1                         # mid stays: the number that came from hi is not checked yet

    print(' '.join(map(str, a)))


main()
