n, k = map(int, input().split())             # n = how many numbers; we want the k-th biggest
numbers = list(map(int, input().split()))

numbers.sort()               # smallest first, so the biggest is at position n-1
print(numbers[n - k])        # the 1st biggest is at n-1, the 2nd at n-2, ..., the k-th at n-k
