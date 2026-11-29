import java.util.*;

public class Main {
    // Another way: match the leftmost buyer with the leftmost seller, again and again, and add bottles x distance.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long[] a = new long[n];
        for (int k = 0; k < n; k++) a[k] = sc.nextLong();

        int i = 0;       // the leftmost house that still wants to buy
        int j = 0;       // the leftmost house that still has bottles to sell
        long work = 0;   // can reach about 2.5 * 10^12, too big for int
        while (true) {
            while (i < n && a[i] <= 0) i++;
            while (j < n && a[j] >= 0) j++;
            if (i == n || j == n) break;              // everyone is served (buying and selling balance)
            long moved = Math.min(a[i], -a[j]);       // bottles carried from house j to house i
            work += moved * Math.abs(i - j);          // each bottle walks |i - j| gaps
            a[i] -= moved;                            // house i needs fewer now
            a[j] += moved;                            // house j has fewer left to sell
        }
        System.out.println(work);
    }
}
