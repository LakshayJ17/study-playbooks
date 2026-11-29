import java.util.*;

public class Main {
    // Another way: treat positions 0..m as stops and jump over dictionary words with BFS, starting from stop 0.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next();
        int n = sc.nextInt();
        String[] words = new String[n];
        for (int k = 0; k < n; k++) words[k] = sc.next();

        int m = s.length();
        boolean[] seen = new boolean[m + 1];   // seen[i] = true once we know stop i can be reached
        seen[0] = true;
        ArrayDeque<Integer> queue = new ArrayDeque<>();
        queue.add(0);
        while (!queue.isEmpty()) {
            int i = queue.poll();
            if (i == m) {
                System.out.println("Yes");     // we jumped exactly to the end of s
                return;
            }
            for (String w : words) {
                int k = i + w.length();        // the stop after this word
                if (k <= m && !seen[k] && s.startsWith(w, i)) {
                    seen[k] = true;            // mark at once, so each stop joins the queue only once
                    queue.add(k);
                }
            }
        }
        System.out.println("No");
    }
}
