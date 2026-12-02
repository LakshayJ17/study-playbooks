class Node:
    def __init__(self, value):
        self.value = value
        self.next = None              # the next node in the chain (None = this is the last node)


n = int(input())                      # n = how many values
values = list(map(int, input().split()))

# build the list, keeping a tail pointer so each append is one step
head = tail = None
for value in values:
    node = Node(value)
    if head is None:                  # the very first node is both the head and the tail
        head = tail = node
    else:
        tail.next = node              # hang the new node after the current last node
        tail = node

# reverse: save the rest, flip the arrow, step forward
previous, current = None, head        # previous = the part already reversed
while current is not None:
    rest = current.next               # 1. remember the rest of the list
    current.next = previous           # 2. turn this node's arrow back
    previous = current                # 3. move both pointers one step
    current = rest
head = previous                       # the old last node is the new head

printed = []
node = head
while node is not None:               # walk the reversed list from its new head
    printed.append(str(node.value))
    node = node.next
print(' '.join(printed))
