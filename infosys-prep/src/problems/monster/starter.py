# Monster Quest
#
# Input:
#   line 1: n     (how many monsters)
#   line 2: exp   (your starting experience)
#   line 3: power[0] .. power[n-1]
#   line 4: bonus[0] .. bonus[n-1]
# Output:
#   the most monsters you can beat. You can
#   fight one only if exp >= its power; a
#   win adds its bonus to exp. Any order,
#   each monster at most once.
#
# Limits: n <= 10^5; exp, each power and bonus
#         up to 10^9
#
# Sample input:
#   2
#   123
#   78 130
#   10 0
# Sample output:
#   2


def solve(n, exp, power, bonus):
    # Write your logic here and return the answer.
    # your code here

    return 0


n = int(input())
exp = int(input())
power = list(map(int, input().split()))
bonus = list(map(int, input().split()))

print(solve(n, exp, power, bonus))
