import java.util.*;

public class Main {
    // The first position whose number is >= target, or nums.length if there is none.
    static int firstAtLeast(long[] nums, long target) {
        int low = 0, high = nums.length - 1;   // the answer is somewhere in positions low..high
        int answer = nums.length;              // "not found": target would go after the last number
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (nums[mid] >= target) {
                answer = mid;                  // mid could be the answer: save it, then look further left
                high = mid - 1;
            } else {
                low = mid + 1;                 // nums[mid] is too small, and so is every number to its left
            }
        }
        return answer;
    }

    // The largest whole number mid with mid * mid <= number: binary search on the answer.
    static long intSqrt(long number) {
        long low = 0, high = Math.min(number, 1000000000L);  // the root of 10^18 is 10^9, so the answer is never bigger
        long answer = 0;
        while (low <= high) {
            long mid = low + (high - low) / 2;  // mid is our guess for the root
            if (mid * mid <= number) {          // "yes": mid works, so save it and try a bigger guess
                answer = mid;
                low = mid + 1;
            } else {                            // "no": mid is too big, and so is every guess above it
                high = mid - 1;
            }
        }
        return answer;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                 // how many sorted numbers
        long target = sc.nextLong();
        long[] nums = new long[n];            // the sorted numbers, smallest first
        for (int i = 0; i < n; i++) {
            nums[i] = sc.nextLong();
        }
        long number = sc.nextLong();          // up to 10^18, so it must be a long

        System.out.println(firstAtLeast(nums, target));
        System.out.println(intSqrt(number));
    }
}
