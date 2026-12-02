n = int(input())                          # n = how many numbers
nums = list(map(int, input().split()))
queries = int(input())                    # how many range questions follow

# prefix[i] = the sum of the first i numbers; prefix[0] = 0 (the sum of no numbers)
prefix = [0] * (n + 1)
for i in range(n):
    prefix[i + 1] = prefix[i] + nums[i]

answers = []
for _ in range(queries):
    left, right = map(int, input().split())              # positions, both ends included
    answers.append(prefix[right + 1] - prefix[left])     # sum of nums[left..right]
print('\n'.join(map(str, answers)))
