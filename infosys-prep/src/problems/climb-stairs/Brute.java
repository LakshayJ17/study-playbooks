// Brute force: plain recursion ways(n) = ways(n - 1) + ways(n - 2), with no table.
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    // the number of ways to climb n steps, worked out again on every call (no table)
    static long ways(int n) {
        if (n <= 2) return n;                    // ways(1) = 1 ("1"), ways(2) = 2 ("1+1" or "2")
        return ways(n - 1) + ways(n - 2);        // the last move was 1 step or 2 steps
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        System.out.println(ways(n) % MOD);
    }
}
