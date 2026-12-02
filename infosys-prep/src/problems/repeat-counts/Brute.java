// Brute force: for each new value, scan the whole list to count its copies
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextLong();

        int repeated = 0;   // different values that appear 2+ times
        int once = 0;       // values that appear exactly once
        for (int i = 0; i < n; i++) {
            long x = a[i];
            boolean seenBefore = false;
            for (int j = 0; j < i; j++) {         // did x already appear to the left?
                if (a[j] == x) { seenBefore = true; break; }
            }
            if (seenBefore) continue;             // this value was counted at its first copy
            int c = 0;
            for (int j = 0; j < n; j++) {         // count every copy of x
                if (a[j] == x) c++;
            }
            if (c > 1) repeated++;
            else once++;
        }
        System.out.println(repeated + " " + once);
    }
}
