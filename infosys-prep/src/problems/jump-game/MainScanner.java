import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();

        int jumps = 0;         // jumps taken so far
        int end = 0;           // the farthest place we can reach with `jumps` jumps
        int far = 0;           // the farthest place we can reach with one jump more
        for (int i = 0; i < n - 1; i++) {       // we never need to jump from the last place
            far = Math.max(far, i + a[i]);      // from place i we can land anywhere up to i + a[i]
            if (i == end) {                     // we have looked at every place reachable with `jumps` jumps
                if (far <= i) {                 // and none of them gets us past i: we are stuck
                    System.out.println(-1);
                    return;
                }
                jumps++;                        // one more jump ...
                end = far;                      // ... reaches every place up to far
                if (end >= n - 1) break;        // the last place is now within reach
            }
        }

        System.out.println(jumps);
    }
}
