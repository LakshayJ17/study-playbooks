n = int(input())                             # n = how many numbers
numbers = list(map(int, input().split()))

# Boyer-Moore voting: a different number cancels one vote of the candidate
candidate, votes = -1, 0
for number in numbers:
    if votes == 0:
        candidate = number          # nobody is ahead: this number becomes the candidate
    if number == candidate:
        votes += 1
    else:
        votes -= 1

# the vote only finds the majority IF there is one, so count the candidate to be sure
total = 0
for number in numbers:
    if number == candidate:
        total += 1
print(candidate if total > n // 2 else -1)
