import java.util.*;

public class Main {
    // Another way: first find where the drop is (the smallest number) with one binary search,
    // then do a plain binary search in the run that can hold the target.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                  // n = how many numbers
        long target = sc.nextLong();
        long[] numbers = new long[n];
        for (int i = 0; i < n; i++) {
            numbers[i] = sc.nextLong();
        }

        // search 1: start = position of the smallest number (the first number after the drop)
        int low = 0, high = n - 1;
        while (low < high) {
            int mid = low + (high - low) / 2;
            if (numbers[mid] > numbers[high]) low = mid + 1;   // the drop is to the right of mid
            else high = mid;                                   // mid..high is sorted: the smallest is at mid or left of it
        }
        int start = low;

        // the two sorted runs are start..n-1 and 0..start-1; pick the one that can hold the target
        if (numbers[start] <= target && target <= numbers[n - 1]) { low = start; high = n - 1; }
        else { low = 0; high = start - 1; }

        // search 2: plain binary search in that run
        int answer = -1;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (numbers[mid] == target) { answer = mid; break; }
            if (numbers[mid] < target) low = mid + 1;
            else high = mid - 1;
        }
        System.out.println(answer);
    }
}
