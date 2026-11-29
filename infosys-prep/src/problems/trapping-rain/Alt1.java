import java.util.*;

public class Main {
    // Another way: precompute the tallest wall on each side of every spot (prefix and suffix maximums).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long[] h = new long[n];
        for (int i = 0; i < n; i++) { h[i] = sc.nextLong(); }

        long[] leftMax = new long[n];     // leftMax[i] = tallest wall from 0 to i
        long[] rightMax = new long[n];    // rightMax[i] = tallest wall from i to n - 1
        leftMax[0] = h[0];
        for (int i = 1; i < n; i++) leftMax[i] = Math.max(leftMax[i - 1], h[i]);           // fill left to right
        rightMax[n - 1] = h[n - 1];
        for (int i = n - 2; i >= 0; i--) rightMax[i] = Math.max(rightMax[i + 1], h[i]);    // fill right to left

        long water = 0;   // can reach about 10^14, too big for int
        for (int i = 0; i < n; i++) {
            // the shorter of the two tallest walls sets the water level above spot i
            water += Math.min(leftMax[i], rightMax[i]) - h[i];
        }
        System.out.println(water);
    }
}
