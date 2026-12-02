// Brute force: for each value 1 to n, search the whole list for it.
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n - 1];                 // the n - 1 numbers we were given
        for (int i = 0; i < n - 1; i++) a[i] = sc.nextInt();

        for (int v = 1; v <= n; v++) {            // try every value from 1 to n
            boolean found = false;
            for (int x : a) {                     // search the whole list for v
                if (x == v) { found = true; break; }
            }
            if (!found) {
                System.out.println(v);            // the first value we cannot find is the missing one
                return;
            }
        }
    }
}
