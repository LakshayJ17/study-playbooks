import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());        // how many numbers
        long target = Long.parseLong(st.nextToken());    // the value to find
        st = new StringTokenizer(br.readLine());
        long[] numbers = new long[n];                    // sorted from small to big
        for (int i = 0; i < n; i++) {
            numbers[i] = Long.parseLong(st.nextToken());
        }

        int low = 0, high = n - 1;               // the first target can only be at positions low .. high
        int first = -1;                          // the earliest position of target found so far (-1 = none yet)
        while (low <= high) {
            int mid = low + (high - low) / 2;    // the middle position (same as (low + high) / 2, but cannot overflow)
            if (numbers[mid] == target) {
                first = mid;                     // found one, but an earlier one may exist
                high = mid - 1;                  // so keep searching the left half
            } else if (numbers[mid] < target) {
                low = mid + 1;                   // too small: the target is to the right
            } else {
                high = mid - 1;                  // too big: the target is to the left
            }
        }
        System.out.println(first);
    }
}
