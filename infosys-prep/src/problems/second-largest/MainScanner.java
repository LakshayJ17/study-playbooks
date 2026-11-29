import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();

        int first = -1;    // the largest value so far (-1 = none yet; every number is at least 1)
        int second = -1;   // the largest value that is SMALLER than first (-1 = none yet)
        for (int x : a) {
            if (x > first) {
                second = first;    // the old largest becomes the runner-up
                first = x;
            } else if (x < first && x > second) {
                second = x;        // not a new largest, but a better runner-up
            }
            // x == first: another copy of the largest, it changes nothing
        }
        System.out.println(second);
    }
}
