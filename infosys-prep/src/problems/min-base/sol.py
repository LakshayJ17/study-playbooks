def all_same(number, base):
    # True if every digit of number, written in this base, is the same
    last_digit = number % base                # the lowest digit
    while number > 0:
        if number % base != last_digit:       # number % base is the current lowest digit
            return False
        number //= base                       # drop that digit and move to the next one
    return True


def smallest_base(number):
    # tiny cases: the number is a single digit
    if number == 1:
        return 2                              # "1" in base 2
    if number == 2:
        return 3                              # "2" in base 3 (base 2 gives "1 0")

    # Part 1: small bases. If base * base <= number, the number has 3 or more digits, so just check.
    base = 2
    while base * base <= number:
        if all_same(number, base):
            return base
        base += 1

    # Part 2: bigger bases give 2 digits. Two equal digits mean number = digit * base + digit = digit * (base + 1),
    # so digit must divide number, and base = number // digit - 1.
    best = number - 1                         # always works: number is "1 1" in base number - 1
    digit = 1
    while digit * digit <= number:            # digit < base, so digit * digit < number
        if number % digit == 0:
            base = number // digit - 1
            if base > digit:                  # a digit must be smaller than its base
                best = min(best, base)
        digit += 1
    return best


number = int(input())                         # the number (M in the statement)
print(smallest_base(number))
