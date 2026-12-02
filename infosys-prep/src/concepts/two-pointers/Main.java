import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken(); int n = (int) in.nval;          // how many numbers
        long[] nums = new long[n];                      // already sorted, smallest first
        for (int i = 0; i < n; i++) {
            in.nextToken();
            nums[i] = (long) in.nval;
        }
        in.nextToken(); long target = (long) in.nval;   // the sum we want

        int left = 0, right = n - 1;           // one pointer at each end
        String answer = "-1";                  // stays -1 if no pair adds up to target
        while (left < right) {
            long total = nums[left] + nums[right];
            if (total == target) {
                answer = left + " " + right;   // found the pair: keep its positions and stop
                break;
            }
            if (total > target) {
                right--;      // too big: even the smallest partner is too much for nums[right], drop it
            } else {
                left++;       // too small: even the biggest partner is not enough for nums[left], drop it
            }
        }
        System.out.println(answer);
    }
}
