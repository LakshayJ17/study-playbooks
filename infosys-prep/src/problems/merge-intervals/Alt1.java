// Another way: sort the start times and the end times as two separate lists, then close a block wherever the next start comes after an end.
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                  // how many bookings
        int[] starts = new int[n];
        int[] ends = new int[n];
        for (int i = 0; i < n; i++) {
            starts[i] = sc.nextInt();
            ends[i] = sc.nextInt();
        }
        Arrays.sort(starts);   // all start times, sorted on their own
        Arrays.sort(ends);     // all end times, sorted on their own

        StringBuilder output = new StringBuilder();
        int blockStart = starts[0];            // where the current busy block begins
        for (int i = 0; i < n; i++) {
            // just after ends[i], i + 1 bookings have ended; the hall is empty if the next start comes later
            if (i == n - 1 || starts[i + 1] > ends[i]) {
                output.append(blockStart).append(' ').append(ends[i]).append('\n');   // close the block at ends[i]
                if (i < n - 1) blockStart = starts[i + 1];                          // the next block begins here
            }
        }
        System.out.print(output);
    }
}
