# Monster Quest
#
# Input:
#   line 1: n            (how many monsters)
#   line 2: experience   (your starting experience)
#   line 3: the n powers
#   line 4: the n bonuses
# Output:
#   the most monsters you can beat. You can
#   fight one only if experience >= its power;
#   a win adds its bonus to experience. Any
#   order, each monster at most once.
#
# Limits: n <= 10^5; experience, each power
#         and each bonus up to 10^9
#
# Sample input:
#   2
#   123
#   78 130
#   10 0
# Sample output:
#   2


def solve(n, experience, powers, bonuses):
    # Write your logic here and return the answer.
    # your code here

    return 0


n = int(input())
experience = int(input())
powers = list(map(int, input().split()))
bonuses = list(map(int, input().split()))

print(solve(n, experience, powers, bonuses))
