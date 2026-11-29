import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n - 1];                 // the n - 1 numbers we were given
        for (int i = 0; i < n - 1; i++) a[i] = sc.nextInt();

        long full = (long) n * (n + 1) / 2;       // 1 + 2 + ... + n; long, because it can pass 2 * 10^9
        long have = 0;                            // the total of the numbers we actually got
        for (int x : a) {
            have += x;
        }

        System.out.println(full - have);          // the gap between the two totals is the missing number
    }
}
