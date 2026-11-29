import java.util.*;

public class Main {
    // Another way: sort the numbers so equal values sit side by side, then measure each run of equal values.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextLong();
        Arrays.sort(a);                        // 1 2 2 3 3 3: each value now forms one run

        int repeated = 0;   // different values that appear 2+ times
        int once = 0;       // values that appear exactly once
        int i = 0;
        while (i < n) {
            int j = i;
            while (j < n && a[j] == a[i]) j++; // walk to the end of this run
            if (j - i > 1) repeated++;         // the run has j - i copies of a[i]
            else once++;
            i = j;                             // the next run starts where this one ended
        }
        System.out.println(repeated + " " + once);
    }
}
