import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());   // how many poles
        StringTokenizer st = new StringTokenizer(br.readLine());
        long[] heights = new long[n];         // heights[i] = how tall pole i is
        for (int i = 0; i < n; i++) {
            heights[i] = Long.parseLong(st.nextToken());
        }

        int left = 0, right = n - 1;          // one pointer at each end: the widest container first
        long best = 0;                        // the water can reach 10^9 x 10^5, too big for int
        while (left < right) {
            long width = right - left;
            long level = Math.min(heights[left], heights[right]);   // the water stops at the shorter pole
            long water = level * width;
            best = Math.max(best, water);
            if (heights[left] < heights[right]) {
                left++;                       // the left pole is shorter: it can never do better, drop it
            } else {
                right--;                      // the right pole is shorter (or equal): drop it
            }
        }
        System.out.println(best);
    }
}
