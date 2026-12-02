import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;                 // n = how many numbers
        in.nextToken();
        long target = (long) in.nval;
        long[] numbers = new long[n];          // a sorted list that was cut and turned
        for (int i = 0; i < n; i++) {
            in.nextToken();
            numbers[i] = (long) in.nval;
        }

        int low = 0, high = n - 1;             // the target can only be at a position from low to high
        int answer = -1;                       // stays -1 if the target is not in the list
        while (low <= high) {
            int mid = low + (high - low) / 2;  // same as (low + high) / 2, but cannot overflow
            if (numbers[mid] == target) {
                answer = mid;
                break;
            }
            if (numbers[low] <= numbers[mid]) {
                // the left half (low..mid) has no drop, so it is sorted
                if (numbers[low] <= target && target < numbers[mid]) {
                    high = mid - 1;            // the target sits inside the sorted left half
                } else {
                    low = mid + 1;             // the target cannot be there, so search the right half
                }
            } else {
                // the drop is in the left half, so the right half (mid..high) is sorted
                if (numbers[mid] < target && target <= numbers[high]) {
                    low = mid + 1;             // the target sits inside the sorted right half
                } else {
                    high = mid - 1;            // the target cannot be there, so search the left half
                }
            }
        }
        System.out.println(answer);
    }
}
