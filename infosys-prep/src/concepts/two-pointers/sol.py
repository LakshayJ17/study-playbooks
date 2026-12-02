n = int(input())                          # n = how many numbers
nums = list(map(int, input().split()))    # already sorted, smallest first
target = int(input())                     # the sum we want

left, right = 0, n - 1                    # one pointer at each end
answer = "-1"                             # stays -1 if no pair adds up to target
while left < right:
    total = nums[left] + nums[right]
    if total == target:
        answer = f"{left} {right}"        # found the pair: keep its positions and stop
        break
    if total > target:
        right -= 1      # too big: even the smallest partner is too much for nums[right], drop it
    else:
        left += 1       # too small: even the biggest partner is not enough for nums[left], drop it
print(answer)
