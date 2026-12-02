import sys

# sys.stdin.read() takes ALL the input at once: the numbers may be spread over many lines,
# and one big read is much faster than calling input() for each of 10^6 lines
words = sys.stdin.read().split()          # every word of the input, line breaks ignored
n = int(words[0])                         # n = how many numbers
nums = list(map(int, words[1:1 + n]))     # the n numbers after it

total = 0
for num in nums:                          # one pass over the numbers: O(n)
    total += num

# one answer, one print (with many answers, collect them in a list and print once at the end)
print(total)
