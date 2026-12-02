first = input().strip()                  # the first word
second = input().strip()                 # the second word

if len(first) != len(second):
    print("NO")                          # different lengths can never use the same letters
else:
    # count[0] is the box for 'a', count[1] for 'b', ..., count[25] for 'z'
    count = [0] * 26
    for letter in first:
        count[ord(letter) - ord('a')] += 1    # the first word puts its letters in
    for letter in second:
        count[ord(letter) - ord('a')] -= 1    # the second word takes its letters out

    answer = "YES"
    for box in count:
        if box != 0:
            answer = "NO"                # some letter appears a different number of times
    print(answer)
