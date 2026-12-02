import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                  // how many numbers
        long limit = sc.nextLong();            // a block's sum must stay <= limit (up to 10^14)
        long[] nums = new long[n];             // positive numbers
        for (int i = 0; i < n; i++) {
            nums[i] = sc.nextLong();
        }

        int left = 0;                          // the window is nums[left..right], both ends included
        long windowSum = 0;                    // the sum of the numbers inside the window
        int best = 0;                          // the longest valid window found so far
        for (int right = 0; right < n; right++) {
            windowSum += nums[right];          // expand: nums[right] comes in on the right
            while (windowSum > limit) {        // too big: shrink from the left
                windowSum -= nums[left];       // nums[left] leaves the window
                left++;
            }
            best = Math.max(best, right - left + 1);   // the window is valid now; count its numbers
        }
        System.out.println(best);
    }
}
