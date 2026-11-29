import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken(); int n = (int) in.nval;
        long[] h = new long[n];
        for (int i = 0; i < n; i++) { in.nextToken(); h[i] = (long) in.nval; }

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
