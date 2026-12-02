// Brute force: try every buy day i with every later sell day j
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long[] price = new long[n];
        for (int i = 0; i < n; i++) price[i] = sc.nextLong();

        long best = 0;                        // not trading at all gives profit 0
        for (int i = 0; i < n; i++)           // buy on day i
            for (int j = i + 1; j < n; j++)   // sell on a later day j
                best = Math.max(best, price[j] - price[i]);

        System.out.println(best);
    }
}
