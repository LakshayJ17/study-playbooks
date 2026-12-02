// Brute force: for each position, build the mountain that keeps it and count the mismatches.
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                             // how many numbers
        int[] numbers = new int[n];
        for (int i = 0; i < n; i++) {
            numbers[i] = sc.nextInt();
        }

        int fewest = n;                                   // changing every number always works
        for (int kept = 0; kept < n; kept++) {            // try the mountain that keeps position 'kept' unchanged
            int start = numbers[kept] - Math.min(kept, n - 1 - kept);   // that mountain's start (its value at both ends)
            int changes = 0;
            for (int i = 0; i < n; i++) {                 // compare every position with that mountain
                if (numbers[i] != start + Math.min(i, n - 1 - i)) changes++;
            }
            fewest = Math.min(fewest, changes);
        }
        System.out.println(fewest);
    }
}
