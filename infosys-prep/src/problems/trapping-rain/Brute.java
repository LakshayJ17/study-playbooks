// Brute force: for every spot, scan left and right for the tallest walls
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long[] h = new long[n];
        for (int i = 0; i < n; i++) h[i] = sc.nextLong();

        long water = 0;                                // can reach about 10^14, so long
        for (int i = 0; i < n; i++) {
            long leftMax = 0;
            for (int j = 0; j <= i; j++) leftMax = Math.max(leftMax, h[j]);    // tallest wall from 0 to i
            long rightMax = 0;
            for (int j = i; j < n; j++) rightMax = Math.max(rightMax, h[j]);   // tallest wall from i to n - 1
            water += Math.min(leftMax, rightMax) - h[i];                       // the lower side sets the level
        }

        System.out.println(water);
    }
}
