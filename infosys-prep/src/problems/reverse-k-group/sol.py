class Node:
    def __init__(self, value):
        self.value = value
        self.next = None          # the next node in the list (None = end of the list)


n, k = map(int, input().split())  # n = how many values, k = the group size
values = list(map(int, input().split()))

# build the list behind a dummy node; 'tail' is always the last node, so adding at the end is one step
dummy = Node(0)
tail = dummy
for value in values:
    node = Node(value)
    tail.next = node
    tail = node

before = dummy                    # the node just in front of the next group
# n // k full groups; the last n % k nodes stay as they are
for group in range(n // k):
    first = before.next           # first node of the group (it will end up last)
    previous = None
    current = first
    for step in range(k):         # turn k arrows around: save, flip, step
        next_node = current.next  # 1. save: remember the rest of the list
        current.next = previous   # 2. flip: this node now points backwards
        previous = current        # 3. step: move both one node forward
        current = next_node
    # now previous = the group's new first node, current = the node after the group
    before.next = previous        # join the front: before -> new first node
    first.next = current          # join the back: new last node -> rest of the list
    before = first                # the next group starts right after it

result = []
node = dummy.next
while node is not None:           # walk the finished list from the start
    result.append(str(node.value))
    node = node.next
print(' '.join(result))
