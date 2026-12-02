low, high = map(int, input().split())   # the range: every number from low to high

shift = 0                                # how many binary digits we have chopped off
# chop the last binary digit off both numbers until they become equal
while low < high:
    low >>= 1                            # >> 1 drops the last binary digit: 5 = 101 becomes 2 = 10
    high >>= 1
    shift += 1

# what is left is the part low and high share; put the chopped digits back as zeros
print(low << shift)
