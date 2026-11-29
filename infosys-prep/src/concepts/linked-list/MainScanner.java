import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    static class Node {
        int val;
        Node next;                 // address of the next node (null = end of the list)
        Node(int val) { this.val = val; }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();

        // build the list, keeping a tail pointer so each append is O(1)
        Node head = null, tail = null;
        for (int i = 0; i < n; i++) {
            Node node = new Node(sc.nextInt());
            if (head == null) { head = tail = node; }
            else { tail.next = node; tail = node; }
        }

        // reverse: save next, flip the arrow, step forward
        Node prev = null, cur = head;
        while (cur != null) {
            Node nxt = cur.next;   // 1. remember the rest of the list
            cur.next = prev;       // 2. turn this node's arrow back
            prev = cur;            // 3. move both pointers one step
            cur = nxt;
        }
        head = prev;               // the old last node is the new head

        StringBuilder out = new StringBuilder();
        cur = head;
        while (cur != null) {      // walk the reversed list
            if (out.length() > 0) out.append(' ');
            out.append(cur.val);
            cur = cur.next;
        }
        System.out.println(out);
    }
}
