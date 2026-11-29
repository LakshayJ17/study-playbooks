// Another way: sort the start times and the end times as two separate lists, then cut a block wherever the next start comes after an end.
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] starts = new int[n];
        int[] ends = new int[n];
        for (int i = 0; i < n; i++) {
            starts[i] = sc.nextInt();
            ends[i] = sc.nextInt();
        }
        Arrays.sort(starts);   // all start times, sorted on their own
        Arrays.sort(ends);     // all end times, sorted on their own

        StringBuilder sb = new StringBuilder();
        int begin = starts[0];     // where the current block begins
        for (int i = 0; i < n; i++) {
            // the hall is free after ends[i] exactly when the next start comes later
            if (i == n - 1 || starts[i + 1] > ends[i]) {
                sb.append(begin).append(' ').append(ends[i]).append('\n');   // close the block at ends[i]
                if (i < n - 1) begin = starts[i + 1];                        // the next block begins here
            }
        }
        System.out.print(sb);
    }
}
