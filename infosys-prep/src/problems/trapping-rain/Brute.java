// Brute force: for every position, scan left and right for the tallest walls
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                 // how many walls
        long[] heights = new long[n];         // the height of each wall, left to right
        for (int i = 0; i < n; i++) {
            heights[i] = sc.nextLong();
        }

        long water = 0;                                // can reach about 10^14, so long
        for (int i = 0; i < n; i++) {
            long leftMax = 0;
            for (int j = 0; j <= i; j++) leftMax = Math.max(leftMax, heights[j]);    // tallest wall from 0 to i
            long rightMax = 0;
            for (int j = i; j < n; j++) rightMax = Math.max(rightMax, heights[j]);   // tallest wall from i to n - 1
            water += Math.min(leftMax, rightMax) - heights[i];                       // the lower side sets the level
        }

        System.out.println(water);
    }
}
