// Brute force: for every window, scan its k numbers for the biggest
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int k = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();

        StringBuilder out = new StringBuilder();
        for (int start = 0; start + k <= n; start++) {   // the window is a[start .. start + k - 1]
            int biggest = a[start];
            for (int j = start + 1; j < start + k; j++) {
                if (a[j] > biggest) biggest = a[j];
            }
            if (start > 0) out.append(' ');
            out.append(biggest);
        }
        System.out.println(out);
    }
}
