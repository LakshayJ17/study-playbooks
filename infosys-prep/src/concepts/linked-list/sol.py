import sys


class Node:
    def __init__(self, val):
        self.val = val
        self.next = None          # address of the next node (None = end of the list)


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    vals = list(map(int, data[1:1 + n]))

    # build the list, keeping a tail pointer so each append is O(1)
    head = tail = None
    for v in vals:
        node = Node(v)
        if head is None:
            head = tail = node
        else:
            tail.next = node
            tail = node

    # reverse: save next, flip the arrow, step forward
    prev, cur = None, head
    while cur is not None:
        nxt = cur.next            # 1. remember the rest of the list
        cur.next = prev           # 2. turn this node's arrow back
        prev = cur                # 3. move both pointers one step
        cur = nxt
    head = prev                   # the old last node is the new head

    out = []
    cur = head
    while cur is not None:        # walk the reversed list
        out.append(str(cur.val))
        cur = cur.next
    print(' '.join(out))


main()
