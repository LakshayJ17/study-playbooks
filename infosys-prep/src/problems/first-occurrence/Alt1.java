import java.util.*;

public class Main {
    // Another way: binary search for the boundary, the first position whose value is >= target, then check it.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long target = sc.nextLong();
        long[] numbers = new long[n];
        for (int i = 0; i < n; i++) {
            numbers[i] = sc.nextLong();
        }

        // find the first position whose value is >= target (the "lower bound");
        // high = n stands for "after the last number"
        int low = 0, high = n;
        while (low < high) {
            int mid = low + (high - low) / 2;    // same as (low + high) / 2, but cannot overflow
            if (numbers[mid] < target) {
                low = mid + 1;                   // numbers[mid] is too small, so the boundary is to the right
            } else {
                high = mid;                      // numbers[mid] >= target: mid itself may be the first one
            }
        }
        // low == high is the boundary; it is the answer only if the target really sits there
        System.out.println(low < n && numbers[low] == target ? low : -1);
    }
}
