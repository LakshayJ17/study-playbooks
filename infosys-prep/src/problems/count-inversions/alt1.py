n = int(input())
numbers = list(map(int, input().split()))

# give each different value a rank 1, 2, 3, ... (smallest value = rank 1), so the tree stays small
values = sorted(set(numbers))
rank_of = {value: position + 1 for position, value in enumerate(values)}
m = len(values)                           # m = how many different values
tree = [0] * (m + 1)                      # Fenwick tree: counts how many numbers of each rank we have seen


def add(rank):                            # one more number with this rank
    while rank <= m:
        tree[rank] += 1
        rank += rank & -rank


def count_up_to(rank):                    # how many seen numbers have rank 1 .. rank
    total = 0
    while rank > 0:
        total += tree[rank]
        rank -= rank & -rank
    return total


inversions = 0
for i in range(n):                        # walk left to right; i numbers are already in the tree
    rank = rank_of[numbers[i]]
    not_bigger = count_up_to(rank)        # earlier numbers that are <= numbers[i]
    inversions += i - not_bigger          # the other earlier numbers are bigger: inversions
    add(rank)

print(inversions)
