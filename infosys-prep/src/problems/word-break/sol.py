text = input().strip()            # the long word with no spaces
n = int(input())                  # n = how many dictionary words
words = set(input().split())      # a set answers "is this a dictionary word?" in one step

m = len(text)                     # m = how many letters in text
# can_cut[i] = True when the first i letters, text[0:i], can be cut into dictionary words
can_cut = [False] * (m + 1)
can_cut[0] = True                 # the empty start needs no words at all
for i in range(1, m + 1):
    for j in range(i):            # j = where the LAST word of text[0:i] starts
        # text[0:j] must be cuttable, and text[j:i] must be one dictionary word
        if can_cut[j] and text[j:i] in words:
            can_cut[i] = True
            break                 # one way is enough

if can_cut[m]:
    print("Yes")
else:
    print("No")
