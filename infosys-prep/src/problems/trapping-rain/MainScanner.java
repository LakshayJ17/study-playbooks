import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long[] h = new long[n];
        for (int i = 0; i < n; i++) { h[i] = sc.nextLong(); }

        int L = 0, R = n - 1;
        long leftMax = 0, rightMax = 0;   // tallest wall seen so far from each side
        long water = 0;
        while (L < R) {
            if (h[L] < h[R]) {
                // the right side has a taller wall, so the left side decides the level at L
                leftMax = Math.max(leftMax, h[L]);
                water += leftMax - h[L];
                L++;
            } else {
                // the left side is at least as tall, so the right side decides the level at R
                rightMax = Math.max(rightMax, h[R]);
                water += rightMax - h[R];
                R--;
            }
        }
        System.out.println(water);
    }
}
