import java.util.*;

public class Main {
    // Another way: treat positions 0..m as stops and jump over dictionary words with BFS, starting from stop 0.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String text = sc.next();                   // the long word with no spaces
        int n = sc.nextInt();                      // how many dictionary words
        String[] words = new String[n];
        for (int i = 0; i < n; i++) {
            words[i] = sc.next();
        }

        int m = text.length();                     // how many letters in text
        boolean[] reached = new boolean[m + 1];    // reached[i] = true once we know stop i can be reached
        reached[0] = true;
        ArrayDeque<Integer> queue = new ArrayDeque<>();   // stops waiting to be explored, oldest first
        queue.add(0);
        while (!queue.isEmpty()) {
            int i = queue.poll();
            if (i == m) {
                System.out.println("Yes");         // we jumped exactly to the end of text
                return;
            }
            for (String word : words) {
                int after = i + word.length();     // the stop after this word
                if (after <= m && !reached[after] && text.startsWith(word, i)) {
                    reached[after] = true;         // mark at once, so each stop joins the queue only once
                    queue.add(after);
                }
            }
        }
        System.out.println("No");
    }
}
