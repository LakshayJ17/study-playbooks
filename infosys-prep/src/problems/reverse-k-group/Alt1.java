import java.util.*;

public class Main {
    // Another way: push the k nodes of a group onto a stack, then pop them; a stack gives them back in reverse order.
    static class Node {
        int val;
        Node next;            // address of the next node (null = end of list)
        Node(int val) { this.val = val; }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int k = sc.nextInt();

        Node dummy = new Node(0);
        Node tail = dummy;
        for (int i = 0; i < n; i++) {
            Node node = new Node(sc.nextInt());
            tail.next = node;
            tail = node;
        }

        Node before = dummy;          // the last node of the finished part
        Node cur = dummy.next;        // the first node not handled yet
        ArrayDeque<Node> stack = new ArrayDeque<>();
        for (int g = 0; g < n / k; g++) {
            for (int step = 0; step < k; step++) {   // push the next k nodes: 1, 2, 3
                stack.push(cur);
                cur = cur.next;
            }
            // now cur = the first node after the group
            while (!stack.isEmpty()) {               // pop them back: 3, 2, 1
                Node node = stack.pop();
                before.next = node;   // hook it after the finished part
                before = node;
            }
            before.next = cur;        // the group's new last node points to the rest of the list
        }

        StringBuilder out = new StringBuilder();
        for (cur = dummy.next; cur != null; cur = cur.next) {   // walk the finished list
            if (out.length() > 0) out.append(' ');
            out.append(cur.val);
        }
        System.out.println(out);
    }
}
