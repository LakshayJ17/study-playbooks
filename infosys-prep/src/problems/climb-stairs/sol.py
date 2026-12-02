MOD = 1000000007

n = int(input())                     # n = how many steps the staircase has

# ways[i] = the number of ways to reach step i
# (n + 2 cells, so that ways[2] exists even when n = 1)
ways = [0] * (n + 2)
ways[1] = 1                          # step 1: only "1"
ways[2] = 2                          # step 2: "1+1" or "2"

for i in range(3, n + 1):
    # the last move was a 1-step (from step i - 1) or a 2-step (from step i - 2)
    ways[i] = (ways[i - 1] + ways[i - 2]) % MOD

print(ways[n])
