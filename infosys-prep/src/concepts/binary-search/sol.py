def first_at_least(nums, target):
    """The first position whose number is >= target, or len(nums) if there is none."""
    low, high = 0, len(nums) - 1   # the answer is somewhere in positions low..high
    answer = len(nums)             # len(nums) means "not found": target would go after the last number
    while low <= high:
        mid = low + (high - low) // 2
        if nums[mid] >= target:
            answer = mid           # mid could be the answer: save it, then look further left
            high = mid - 1
        else:
            low = mid + 1          # nums[mid] is too small, and so is every number to its left
    return answer


def int_sqrt(number):
    """The largest whole number mid with mid * mid <= number: binary search on the answer."""
    low, high = 0, min(number, 10**9)   # the root of 10^18 is 10^9, so the answer is never bigger
    answer = 0
    while low <= high:
        mid = low + (high - low) // 2   # mid is our guess for the root
        if mid * mid <= number:         # "yes": mid works, so save it and try a bigger guess
            answer = mid
            low = mid + 1
        else:                           # "no": mid is too big, and so is every guess above it
            high = mid - 1
    return answer


n, target = map(int, input().split())    # n = how many sorted numbers
nums = list(map(int, input().split()))   # the sorted numbers, smallest first
number = int(input())                    # we find the integer square root of this

print(first_at_least(nums, target))
print(int_sqrt(number))
