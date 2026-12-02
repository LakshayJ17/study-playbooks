// Brute force: for each place, compare it with every number to its right.
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextLong();

        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {             // judge every place, left to right
            boolean isLeader = true;
            for (int j = i + 1; j < n; j++) {     // compare with every number to its right
                if (a[j] >= a[i]) {               // an equal or bigger number to the right stops it
                    isLeader = false;
                    break;
                }
            }
            if (isLeader) {
                if (out.length() > 0) out.append(' ');
                out.append(a[i]);
            }
        }
        System.out.println(out);                  // already in the array's order
    }
}
