// Brute force: try every pair of poles i < j and keep the most water.
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long[] heights = new long[n];             // long: the water can reach about 10^14
        for (int i = 0; i < n; i++) {
            heights[i] = sc.nextLong();
        }

        long best = 0;
        for (int i = 0; i < n; i++) {             // i = position of the left pole
            for (int j = i + 1; j < n; j++) {     // j = position of a pole to its right
                long width = j - i;
                long level = Math.min(heights[i], heights[j]);   // the water stops at the shorter pole
                best = Math.max(best, level * width);
            }
        }
        System.out.println(best);
    }
}
