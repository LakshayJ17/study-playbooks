// Brute force: AND together every number from L to R, one by one
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long L = sc.nextLong();
        long R = sc.nextLong();

        long ans = L;
        long x = L + 1;                       // long, so x + 1 cannot overflow near 2^31
        while (x <= R && ans != 0) {          // once ans is 0, AND can never switch a bit back on
            ans &= x;
            x++;
        }
        System.out.println(ans);
    }
}
