// Brute force: for each position, build the mountain that keeps it and count the mismatches.
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();

        int fewest = n;                                   // changing every number always works
        for (int j = 0; j < n; j++) {                     // try the mountain that keeps position j unchanged
            int c = a[j] - Math.min(j, n - 1 - j);        // that mountain's end value
            int changes = 0;
            for (int i = 0; i < n; i++) {                 // compare every position with that mountain
                if (a[i] != c + Math.min(i, n - 1 - i)) changes++;
            }
            fewest = Math.min(fewest, changes);
        }
        System.out.println(fewest);
    }
}
