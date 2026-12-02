// Brute force: from each position, scan right for the first bigger number.
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextLong();

        long[] ans = new long[n];
        Arrays.fill(ans, -1);                    // -1 until we find someone bigger
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {    // scan to the right of i
                if (a[j] > a[i]) {
                    ans[i] = a[j];               // the first bigger number: stop looking
                    break;
                }
            }
        }

        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) sb.append(' ');
            sb.append(ans[i]);
        }
        System.out.println(sb);
    }
}
