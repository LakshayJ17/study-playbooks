// Brute force: walk from the left and stop at the first number equal to the target.
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long target = sc.nextLong();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextLong();

        int ans = -1;                    // stays -1 if the target never shows up
        for (int i = 0; i < n; i++) {    // walk from the left
            if (a[i] == target) {
                ans = i;                 // the first match from the left is the first occurrence
                break;
            }
        }
        System.out.println(ans);
    }
}
