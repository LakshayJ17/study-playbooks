import java.io.*;
import java.util.*;

public class Main {
    static class Node {
        int val;
        Node next;            // address of the next node (null = end of list)
        Node(int val) { this.val = val; }
    }

    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken(); int n = (int) in.nval;
        in.nextToken(); int k = (int) in.nval;

        // build the list behind a dummy node; the tail pointer makes appends O(1)
        Node dummy = new Node(0);
        Node tail = dummy;
        for (int i = 0; i < n; i++) {
            in.nextToken();
            Node node = new Node((int) in.nval);
            tail.next = node;
            tail = node;
        }

        Node before = dummy;          // the node just in front of the next group
        // n / k full groups; the last n % k nodes stay as they are
        for (int g = 0; g < n / k; g++) {
            Node first = before.next; // first node of the group (it will end up last)
            Node prev = null, cur = first;
            for (int step = 0; step < k; step++) {   // reverse k arrows
                Node nxt = cur.next;  // 1. remember the rest of the list
                cur.next = prev;      // 2. turn this node's arrow back
                prev = cur;           // 3. move both pointers one step
                cur = nxt;
            }
            // now prev = the group's new first node, cur = the node after the group
            before.next = prev;       // join the front: before -> new first node
            first.next = cur;         // join the back: new last node -> rest of list
            before = first;           // the next group starts right after it
        }

        StringBuilder out = new StringBuilder();
        for (Node cur = dummy.next; cur != null; cur = cur.next) {   // walk the list
            if (out.length() > 0) out.append(' ');
            out.append(cur.val);
        }
        System.out.println(out);
    }
}
