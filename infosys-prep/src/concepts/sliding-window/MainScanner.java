import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long S = sc.nextLong();
        long[] a = new long[n];                 // positive numbers
        for (int i = 0; i < n; i++) { a[i] = sc.nextLong(); }

        int L = 0;
        long windowSum = 0;
        int best = 0;
        for (int R = 0; R < n; R++) {
            windowSum += a[R];                  // expand: a[R] comes in
            while (windowSum > S) {             // too big: shrink from the left
                windowSum -= a[L];
                L++;
            }
            best = Math.max(best, R - L + 1);   // window L..R is valid now
        }
        System.out.println(best);
    }
}
