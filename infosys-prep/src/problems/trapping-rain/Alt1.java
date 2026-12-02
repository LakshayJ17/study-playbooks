import java.util.*;

public class Main {
    // Another way: work out the tallest wall on each side of every position first (two helper arrays).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                 // how many walls
        long[] heights = new long[n];         // the height of each wall, left to right
        for (int i = 0; i < n; i++) {
            heights[i] = sc.nextLong();
        }

        long[] leftMax = new long[n];     // leftMax[i] = tallest wall from position 0 to i
        long[] rightMax = new long[n];    // rightMax[i] = tallest wall from position i to n - 1
        leftMax[0] = heights[0];
        for (int i = 1; i < n; i++) leftMax[i] = Math.max(leftMax[i - 1], heights[i]);           // fill left to right
        rightMax[n - 1] = heights[n - 1];
        for (int i = n - 2; i >= 0; i--) rightMax[i] = Math.max(rightMax[i + 1], heights[i]);    // fill right to left

        long water = 0;   // can reach about 10^14, too big for int
        for (int i = 0; i < n; i++) {
            // the lower of the two tallest walls sets the water level above position i
            water += Math.min(leftMax[i], rightMax[i]) - heights[i];
        }
        System.out.println(water);
    }
}
