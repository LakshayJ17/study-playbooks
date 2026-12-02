n = int(input())                          # n = how many numbers
nums = list(map(int, input().split()))

count = {}      # count[value] = how many times we have seen this value so far
order = []      # each value once, in the order it first appeared
for num in nums:
    if num not in count:                  # first time we meet this value
        count[num] = 0
        order.append(num)
    count[num] += 1                       # every number, new or not, adds 1 to its own count

for num in order:
    print(num, count[num])
