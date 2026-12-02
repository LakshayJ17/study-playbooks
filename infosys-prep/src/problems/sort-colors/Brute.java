// Brute force: selection sort, putting the smallest remaining number into each place
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();

        for (int i = 0; i < n; i++) {
            int minAt = i;                     // place of the smallest number in a[i .. n-1]
            for (int j = i + 1; j < n; j++) {
                if (a[j] < a[minAt]) minAt = j;
            }
            int t = a[i];                      // put that smallest number at place i
            a[i] = a[minAt];
            a[minAt] = t;
        }

        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) out.append(' ');
            out.append(a[i]);
        }
        System.out.println(out);
    }
}
