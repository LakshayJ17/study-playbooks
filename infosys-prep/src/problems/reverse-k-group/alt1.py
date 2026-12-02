# Another way: push the k nodes of a group onto a stack, then pop them;
# a stack gives things back in reverse order (last in, first out).
class Node:
    def __init__(self, value):
        self.value = value
        self.next = None          # the next node in the list (None = end of the list)


n, k = map(int, input().split())  # n = how many values, k = the group size
values = list(map(int, input().split()))

dummy = Node(0)
tail = dummy
for value in values:
    node = Node(value)
    tail.next = node
    tail = node

before = dummy                    # the last node of the finished part
current = dummy.next              # the first node not handled yet
for group in range(n // k):
    stack = []
    for step in range(k):         # push the next k nodes: 1, 2, 3
        stack.append(current)
        current = current.next
    # now current = the first node after the group
    while stack:                  # pop them back: 3, 2, 1
        node = stack.pop()
        before.next = node        # hook it after the finished part
        before = node
    before.next = current         # the group's new last node points to the rest of the list

result = []
node = dummy.next
while node is not None:
    result.append(str(node.value))
    node = node.next
print(' '.join(result))
