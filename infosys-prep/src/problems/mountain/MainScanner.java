import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();

        // a mountain looks like: c, c+1, c+2, ..., c+2, c+1, c
        // position i must hold c + (distance of i from the nearer end)
        HashMap<Integer, Integer> count = new HashMap<>();   // count[c] = how many elements vote for c
        for (int i = 0; i < n; i++) {
            int dist = Math.min(i, n - 1 - i);
            int c = a[i] - dist;                 // the c this element "votes" for
            count.merge(c, 1, Integer::sum);     // add 1 to count[c] (starts at 1 if c is new)
        }

        // keep the elements that agree on the most popular c, change the rest
        int best = 0;                            // the most votes that any one c gets
        for (int votes : count.values()) best = Math.max(best, votes);
        System.out.println(n - best);
    }
}
