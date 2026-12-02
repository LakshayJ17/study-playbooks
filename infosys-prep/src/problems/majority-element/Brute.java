// Brute force: for each number, count its copies by scanning the whole list.
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();

        for (int x : a) {                    // each number is a possible answer
            int total = 0;
            for (int y : a) {                // count its copies by scanning the whole list
                if (y == x) total++;
            }
            if (total > n / 2) {             // more than half: with n = 7, n / 2 = 3, so 4 or more
                System.out.println(x);
                return;
            }
        }
        System.out.println(-1);
    }
}
