// Brute force: check every number from left to right
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long target = sc.nextLong();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextLong();

        int ans = -1;                      // stays -1 if the target is not in the list
        for (int i = 0; i < n; i++) {
            if (a[i] == target) {
                ans = i;                   // found it: remember the index and stop
                break;
            }
        }
        System.out.println(ans);
    }
}
