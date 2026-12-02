import java.util.*;

public class Main {
    // Another way: push the k nodes of a group onto a stack, then pop them;
    // a stack gives things back in reverse order (last in, first out).
    static class Node {
        int value;
        Node next;                // the next node in the list (null = end of the list)
        Node(int value) { this.value = value; }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();     // n = how many values
        int k = sc.nextInt();     // k = the group size
        int[] values = new int[n];
        for (int i = 0; i < n; i++) {
            values[i] = sc.nextInt();
        }

        Node dummy = new Node(0);
        Node tail = dummy;
        for (int value : values) {
            Node node = new Node(value);
            tail.next = node;
            tail = node;
        }

        Node before = dummy;              // the last node of the finished part
        Node current = dummy.next;        // the first node not handled yet
        ArrayDeque<Node> stack = new ArrayDeque<>();
        for (int group = 0; group < n / k; group++) {
            for (int step = 0; step < k; step++) {   // push the next k nodes: 1, 2, 3
                stack.push(current);
                current = current.next;
            }
            // now current = the first node after the group
            while (!stack.isEmpty()) {               // pop them back: 3, 2, 1
                Node node = stack.pop();
                before.next = node;       // hook it after the finished part
                before = node;
            }
            before.next = current;        // the group's new last node points to the rest of the list
        }

        StringBuilder output = new StringBuilder();
        for (Node node = dummy.next; node != null; node = node.next) {   // walk the finished list
            if (output.length() > 0) output.append(' ');
            output.append(node.value);
        }
        System.out.println(output);
    }
}
