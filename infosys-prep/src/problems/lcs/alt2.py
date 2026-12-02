import sys

# The two strings may be on one line or on two lines, so we read every word of the input at once.
data = sys.stdin.read().split()
first, second = data[0], data[1]
m, n = len(first), len(second)        # m, n = how many letters in each string

# keep only two rows of the table: above = row i - 1, row = row i
above = [0] * (n + 1)                 # row 0: all 0
for i in range(1, m + 1):
    row = [0] * (n + 1)               # row[0] = 0: column 0 is always 0
    for j in range(1, n + 1):
        if first[i - 1] == second[j - 1]:
            row[j] = above[j - 1] + 1             # match: up-left + 1
        else:
            row[j] = max(above[j], row[j - 1])    # bigger of up and left
    above = row                       # row i becomes "the row above" for row i + 1

print(above[n])
