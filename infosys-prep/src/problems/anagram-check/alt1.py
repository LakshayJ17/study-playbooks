first = input().strip()
second = input().strip()

# sort the letters of each word: anagrams become the very same list
sorted_first = sorted(first)             # listen -> e i l n s t
sorted_second = sorted(second)           # silent -> e i l n s t
print("YES" if sorted_first == sorted_second else "NO")   # also checks the lengths
