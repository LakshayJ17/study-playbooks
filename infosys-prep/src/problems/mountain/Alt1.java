// Another way: sort the votes c = a[i] - dist, then find the longest run of equal votes (no hash map).
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();

        // same votes as the main code: element i can stay only if the mountain starts at c = a[i] - dist
        int[] votes = new int[n];
        for (int i = 0; i < n; i++) {
            int dist = Math.min(i, n - 1 - i);
            votes[i] = a[i] - dist;
        }
        Arrays.sort(votes);   // equal votes now sit side by side

        int best = 0;         // the longest run of equal votes
        int run = 0;          // length of the run that ends at votes[i]
        for (int i = 0; i < n; i++) {
            if (i > 0 && votes[i] == votes[i - 1]) run++;   // same c as the one before: the run grows
            else run = 1;                                   // a new c starts a new run
            best = Math.max(best, run);
        }

        System.out.println(n - best);
    }
}
