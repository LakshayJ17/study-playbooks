# Brute force: try base 2, 3, 4, ... until all digits of the number are the same


def all_same(number, base):
    # True if every digit of number, written in this base, is the same
    last_digit = number % base                # the lowest digit
    while number > 0:
        if number % base != last_digit:
            return False
        number //= base                       # drop that digit
    return True


number = int(input())
base = 2
while not all_same(number, base):             # try every base in order: the first that works is the smallest
    base += 1
print(base)                                   # it always stops: base number - 1 writes it as "1 1"
