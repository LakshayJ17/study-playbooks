import java.util.*;

public class Main {
    static class Node {
        int value;
        Node next;                     // the next node in the chain (null = this is the last node)
        Node(int value) { this.value = value; }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                  // how many values
        int[] values = new int[n];
        for (int i = 0; i < n; i++) {
            values[i] = sc.nextInt();
        }

        // build the list, keeping a tail pointer so each append is one step
        Node head = null, tail = null;
        for (int value : values) {
            Node node = new Node(value);
            if (head == null) {                // the very first node is both the head and the tail
                head = tail = node;
            } else {
                tail.next = node;              // hang the new node after the current last node
                tail = node;
            }
        }

        // reverse: save the rest, flip the arrow, step forward
        Node previous = null, current = head;  // previous = the part already reversed
        while (current != null) {
            Node rest = current.next;          // 1. remember the rest of the list
            current.next = previous;           // 2. turn this node's arrow back
            previous = current;                // 3. move both pointers one step
            current = rest;
        }
        head = previous;                       // the old last node is the new head

        StringBuilder printed = new StringBuilder();
        Node node = head;
        while (node != null) {                 // walk the reversed list from its new head
            if (printed.length() > 0) printed.append(' ');
            printed.append(node.value);
            node = node.next;
        }
        System.out.println(printed);
    }
}
