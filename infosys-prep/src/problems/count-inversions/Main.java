import java.io.*;
import java.util.*;

public class Main {

    // sorts numbers[low..high-1] and returns how many inversions are inside it
    static long sortCount(int[] numbers, int[] merged, int low, int high) {
        if (high - low <= 1) return 0;        // 0 or 1 number: nothing can be out of order
        int mid = (low + high) / 2;
        // inversions inside the left half + inside the right half (both halves come back sorted)
        long inversions = sortCount(numbers, merged, low, mid) + sortCount(numbers, merged, mid, high);

        // merge the two sorted halves into 'merged', and count the pairs that cross the middle
        int i = low, j = mid;                 // i walks the left half, j walks the right half
        int slot = low;                       // the next free cell of 'merged'
        while (i < mid && j < high) {
            if (numbers[i] <= numbers[j]) {
                merged[slot] = numbers[i];    // the left number is not bigger: no inversion here
                i++;
            } else {
                merged[slot] = numbers[j];    // the right number jumps ahead of every left number still waiting
                j++;
                inversions += mid - i;        // numbers[i .. mid-1] are all bigger than it
            }
            slot++;
        }
        while (i < mid) merged[slot++] = numbers[i++];    // copy what is left of the left half
        while (j < high) merged[slot++] = numbers[j++];   // copy what is left of the right half
        for (int position = low; position < high; position++) {
            numbers[position] = merged[position];         // numbers[low..high-1] is now sorted
        }
        return inversions;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());   // how many numbers
        StringTokenizer st = new StringTokenizer(br.readLine());
        int[] numbers = new int[n];
        for (int i = 0; i < n; i++) {
            numbers[i] = Integer.parseInt(st.nextToken());
        }
        int[] merged = new int[n];            // one shared helper array for every merge
        System.out.println(sortCount(numbers, merged, 0, n));   // long: up to about 5 * 10^9
    }
}
