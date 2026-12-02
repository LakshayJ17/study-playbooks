// Brute force: fill the k places one by one, trying every value 1..n that is a multiple of the last one.
import java.util.*;

public class Main {
    static final int MOD = 10000;   // the modulus reported for this problem; check your statement
    static int n, k;

    // number of ways to finish an array that has length elements and ends with last
    static int count(int last, int length) {
        if (length == k) return 1;                        // the array is full: one valid array
        int total = 0;
        for (int nxt = 1; nxt <= n; nxt++) {              // try every value for the next place
            if (nxt % last == 0) {                        // it must be a multiple of the last element
                total = (total + count(nxt, length + 1)) % MOD;
            }
        }
        return total;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        n = sc.nextInt();
        k = sc.nextInt();

        int total = 0;
        for (int first = 1; first <= n; first++) {        // any value can start the array
            total = (total + count(first, 1)) % MOD;
        }
        System.out.println(total);
    }
}
