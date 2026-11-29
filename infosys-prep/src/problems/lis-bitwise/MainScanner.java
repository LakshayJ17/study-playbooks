import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();

        // (x & y) * 2 < (x | y) holds exactly when x and y have different highest bits.
        // So a valid chain is one where the bit length strictly increases.
        int[] best = new int[64];   // best[L] = longest chain ending with bit length L

        for (int i = 0; i < n; i++) {
            long x = sc.nextLong();
            int L = 64 - Long.numberOfLeadingZeros(x);   // bit length: 12 -> 4, 0 -> 0
            int cur = 1;
            for (int s = 0; s < L; s++) cur = Math.max(cur, best[s] + 1);  // extend a shorter-bit chain
            best[L] = Math.max(best[L], cur);
        }

        int answer = 0;
        for (int v : best) answer = Math.max(answer, v);
        System.out.println(answer);
    }
}
