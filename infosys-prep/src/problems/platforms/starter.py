# Minimum Platforms
#
# Input:
#   line 1: n   (n = how many trains)
#   line 2: the n arrival times
#   line 3: the n departure times
#   (times are HHMM: 950 is 9:50)
# Output:
#   the fewest platforms so that no train
#   waits (a train arriving in the minute
#   another leaves needs its own platform)
#
# Limits: n <= 10^5, times from 0 to 2359
#
# Sample input:
#   6
#   900 940 950 1100 1500 1800
#   910 1200 1120 1130 1900 2000
# Sample output:
#   3


def solve(n, arrivals, departures):
    # Write your logic here and return the answer.
    # your code here

    return 0


n = int(input())
arrivals = list(map(int, input().split()))
departures = list(map(int, input().split()))

print(solve(n, arrivals, departures))
