# Brute force: keep the values in a plain list, reverse each full block of k inside it, print
n, k = map(int, input().split())  # n = how many values, k = the group size
values = list(map(int, input().split()))

# n // k full blocks; the last n % k values stay as they are
for group in range(n // k):
    i = group * k                 # first position of this block
    j = group * k + k - 1         # last position of this block
    while i < j:                  # swap the two ends and walk inwards
        values[i], values[j] = values[j], values[i]
        i += 1
        j -= 1

print(' '.join(map(str, values)))
