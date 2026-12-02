// Brute force: copy the values into an array, reverse each full block of k inside it, print
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int k = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();

        // n / k full blocks; the last n % k values stay as they are
        for (int g = 0; g < n / k; g++) {
            int i = g * k;                // first place of block g
            int j = g * k + k - 1;        // last place of block g
            while (i < j) {               // swap the two ends and walk inwards
                int t = a[i];
                a[i] = a[j];
                a[j] = t;
                i++;
                j--;
            }
        }

        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) out.append(' ');
            out.append(a[i]);
        }
        System.out.println(out);
    }
}
