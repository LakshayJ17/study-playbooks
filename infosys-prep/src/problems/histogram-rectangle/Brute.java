// Brute force: try every block L..R of bars, keeping the shortest bar as R moves right.
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long[] h = new long[n];                  // long, so the area cannot overflow
        for (int i = 0; i < n; i++) h[i] = sc.nextLong();

        long best = 0;
        for (int L = 0; L < n; L++) {            // first bar of the block
            long low = h[L];                     // shortest bar in L..R so far
            for (int R = L; R < n; R++) {        // last bar of the block, moving right
                low = Math.min(low, h[R]);
                long area = low * (R - L + 1);   // the block is low tall and R - L + 1 wide
                best = Math.max(best, area);
            }
        }
        System.out.println(best);
    }
}
