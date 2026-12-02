// Brute force: check every pair of positions i < j
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long k = sc.nextLong();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextLong();

        long pairs = 0;
        for (int i = 0; i < n; i++)              // the left card
            for (int j = i + 1; j < n; j++)      // every card to its right
                if (a[i] + a[j] == k) pairs++;

        System.out.println(pairs);
    }
}
