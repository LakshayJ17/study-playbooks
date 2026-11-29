import java.util.*;

public class Main {
    // Another way: one pass with a queue; drop the front while it has repeated, so the front is always the answer so far.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next();   // the word (no spaces inside)

        int[] count = new int[256];
        ArrayDeque<Character> queue = new ArrayDeque<>();   // characters in first-seen order
        for (char ch : s.toCharArray()) {
            count[ch]++;
            if (count[ch] == 1) queue.addLast(ch);   // new character: it may be the answer later
            // the front has repeated since it joined: it can never be the answer, drop it
            while (!queue.isEmpty() && count[queue.peekFirst()] > 1) queue.pollFirst();
        }

        if (!queue.isEmpty()) System.out.println(queue.peekFirst());
        else System.out.println(-1);
    }
}
