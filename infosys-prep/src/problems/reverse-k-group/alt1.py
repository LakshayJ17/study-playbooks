# Another way: push the k nodes of a group onto a stack, then pop them; a stack gives them back in reverse order.
import sys


class Node:
    def __init__(self, val):
        self.val = val
        self.next = None      # address of the next node (None = end of list)


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])

    dummy = Node(0)
    tail = dummy
    for i in range(n):
        node = Node(int(data[2 + i]))
        tail.next = node
        tail = node

    before = dummy            # the last node of the finished part
    cur = dummy.next          # the first node not handled yet
    for g in range(n // k):
        stack = []
        for step in range(k):     # push the next k nodes: 1, 2, 3
            stack.append(cur)
            cur = cur.next
        # now cur = the first node after the group
        while stack:              # pop them back: 3, 2, 1
            node = stack.pop()
            before.next = node    # hook it after the finished part
            before = node
        before.next = cur         # the group's new last node points to the rest of the list

    out = []
    cur = dummy.next
    while cur is not None:
        out.append(str(cur.val))
        cur = cur.next
    print(' '.join(out))


main()
