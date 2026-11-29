import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();

        // a[0 .. lo-1] are 0s, a[lo .. mid-1] are 1s, a[mid .. hi] are not looked at yet, a[hi+1 .. n-1] are 2s
        int lo = 0, mid = 0, hi = n - 1;
        while (mid <= hi) {
            if (a[mid] == 0) {
                int tmp = a[lo]; a[lo] = a[mid]; a[mid] = tmp;   // send the 0 to the end of the 0 zone
                lo++;
                mid++;
            } else if (a[mid] == 1) {
                mid++;                                           // a 1 is already in the right zone
            } else {
                int tmp = a[mid]; a[mid] = a[hi]; a[hi] = tmp;   // send the 2 to the front of the 2 zone
                hi--;                                            // mid stays: the number that came from hi is not checked yet
            }
        }

        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) out.append(' ');
            out.append(a[i]);
        }
        System.out.println(out);
    }
}
