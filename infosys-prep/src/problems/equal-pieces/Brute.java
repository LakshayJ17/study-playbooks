// Brute force: try every piece count p from the length down to 1; p works when it divides every letter count.
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next();

        // count how many times each letter appears
        int[] count = new int[256];
        for (char ch : s.toCharArray()) count[ch]++;

        // try every number of pieces p, from the most possible down to 1
        for (int p = s.length(); p >= 1; p--) {
            boolean ok = true;
            for (int c : count) {
                if (c > 0 && c % p != 0) {
                    ok = false;             // this letter cannot be shared equally among p pieces
                    break;
                }
            }
            if (ok) {
                System.out.println(p);      // the first p that works is the largest
                return;
            }
        }
    }
}
