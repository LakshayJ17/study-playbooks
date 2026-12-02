import java.io.*;
import java.util.*;

public class Main {
    static class Node {
        int value;
        Node next;                // the next node in the list (null = end of the list)
        Node(int value) { this.value = value; }
    }

    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;    // n = how many values
        in.nextToken();
        int k = (int) in.nval;    // k = the group size
        int[] values = new int[n];
        for (int i = 0; i < n; i++) {
            in.nextToken();
            values[i] = (int) in.nval;
        }

        // build the list behind a dummy node; 'tail' is always the last node, so adding at the end is one step
        Node dummy = new Node(0);
        Node tail = dummy;
        for (int value : values) {
            Node node = new Node(value);
            tail.next = node;
            tail = node;
        }

        Node before = dummy;                  // the node just in front of the next group
        // n / k full groups; the last n % k nodes stay as they are
        for (int group = 0; group < n / k; group++) {
            Node first = before.next;         // first node of the group (it will end up last)
            Node previous = null;
            Node current = first;
            for (int step = 0; step < k; step++) {   // turn k arrows around: save, flip, step
                Node nextNode = current.next; // 1. save: remember the rest of the list
                current.next = previous;      // 2. flip: this node now points backwards
                previous = current;           // 3. step: move both one node forward
                current = nextNode;
            }
            // now previous = the group's new first node, current = the node after the group
            before.next = previous;           // join the front: before -> new first node
            first.next = current;             // join the back: new last node -> rest of the list
            before = first;                   // the next group starts right after it
        }

        StringBuilder output = new StringBuilder();
        for (Node node = dummy.next; node != null; node = node.next) {   // walk the finished list
            if (output.length() > 0) output.append(' ');
            output.append(node.value);
        }
        System.out.println(output);
    }
}
