// Brute force: carry one bottle at a time, from the leftmost seller to the leftmost buyer
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();

        long work = 0;
        while (true) {
            int i = 0;
            while (i < n && a[i] <= 0) i++;   // the leftmost house that still wants a bottle
            if (i == n) break;                // nobody wants bottles any more
            int j = 0;
            while (a[j] >= 0) j++;            // the leftmost house that still has a bottle to sell
            a[i]--;                           // one bottle walks from house j to house i
            a[j]++;
            work += Math.abs(i - j);          // it crosses |i - j| gaps
        }

        System.out.println(work);
    }
}
