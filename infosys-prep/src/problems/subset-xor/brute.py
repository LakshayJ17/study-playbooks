# Brute force: try every subset with 1 to n // 2 numbers (take or skip each number)
import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = list(map(int, data[1:1 + n]))
    budget = n // 2

    def best_xor(i, picked, x):
        # a[0..i-1] are decided: `picked` of them taken, their XOR is x
        if i == n:
            return x if picked >= 1 else 0           # at least one number must be taken
        answer = best_xor(i + 1, picked, x)          # skip a[i]
        if picked < budget:                          # take a[i], if the budget allows
            answer = max(answer, best_xor(i + 1, picked + 1, x ^ a[i]))
        return answer

    print(best_xor(0, 0, 0))


main()
