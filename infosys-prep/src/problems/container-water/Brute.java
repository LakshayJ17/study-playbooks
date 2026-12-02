// Brute force: try every pair of poles i < j and keep the largest min(h[i], h[j]) * (j - i).
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long[] h = new long[n];                   // long: an area can reach about 10^14
        for (int i = 0; i < n; i++) h[i] = sc.nextLong();

        long best = 0;
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {     // every pair of poles i < j
                long width = j - i;
                long height = Math.min(h[i], h[j]);   // water stops at the shorter pole
                best = Math.max(best, height * width);
            }
        }
        System.out.println(best);
    }
}
