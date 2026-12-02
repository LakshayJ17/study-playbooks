// Brute force: sort, then walk back from the end past every copy of the largest
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();

        Arrays.sort(a);                        // smallest first, so the largest is at the end
        int first = a[n - 1];                  // the largest value
        int i = n - 1;
        while (i >= 0 && a[i] == first) i--;   // walk back past every copy of the largest
        int second = (i >= 0) ? a[i] : -1;     // fell off the start: every number equals first

        System.out.println(second);
    }
}
