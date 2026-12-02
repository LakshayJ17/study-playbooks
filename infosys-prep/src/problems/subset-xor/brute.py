# Brute force: try every subset with 1 to n // 2 numbers (take or skip each number)
n = int(input())                              # n = how many numbers (even)
numbers = list(map(int, input().split()))
budget = n // 2                               # we may pick at most this many numbers


def best_xor(i, picked, value):
    # numbers[0..i-1] are decided: `picked` of them are taken, and their XOR is value
    if i == n:
        return value if picked >= 1 else 0           # at least one number must be taken
    answer = best_xor(i + 1, picked, value)          # skip numbers[i]
    if picked < budget:                              # take numbers[i], if the budget allows
        answer = max(answer, best_xor(i + 1, picked + 1, value ^ numbers[i]))
    return answer


print(best_xor(0, 0, 0))
