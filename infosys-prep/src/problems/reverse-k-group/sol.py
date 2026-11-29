import sys


class Node:
    def __init__(self, val):
        self.val = val
        self.next = None      # address of the next node (None = end of list)


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])

    # build the list behind a dummy node; the tail pointer makes appends O(1)
    dummy = Node(0)
    tail = dummy
    for i in range(n):
        node = Node(int(data[2 + i]))
        tail.next = node
        tail = node

    before = dummy            # the node just in front of the next group
    # n // k full groups; the last n % k nodes stay as they are
    for g in range(n // k):
        first = before.next   # first node of the group (it will end up last)
        prev, cur = None, first
        for step in range(k):     # reverse k arrows: save, flip, step
            nxt = cur.next        # 1. remember the rest of the list
            cur.next = prev       # 2. turn this node's arrow back
            prev = cur            # 3. move both pointers one step
            cur = nxt
        # now prev = the group's new first node, cur = the node after the group
        before.next = prev    # join the front: before -> new first node
        first.next = cur      # join the back: new last node -> rest of list
        before = first        # the next group starts right after it

    out = []
    cur = dummy.next
    while cur is not None:    # walk the finished list
        out.append(str(cur.val))
        cur = cur.next
    print(' '.join(out))


main()
