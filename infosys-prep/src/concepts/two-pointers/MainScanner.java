import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                  // how many numbers
        long[] nums = new long[n];             // already sorted, smallest first
        for (int i = 0; i < n; i++) {
            nums[i] = sc.nextLong();
        }
        long target = sc.nextLong();           // the sum we want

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
