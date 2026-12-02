// Another way: sort the starts (number - pattern), then find the longest run of equal starts (no map).
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                    // how many numbers
        int[] numbers = new int[n];
        for (int i = 0; i < n; i++) {
            numbers[i] = sc.nextInt();
        }

        // the same starts as the main code: number i can stay only in the mountain that starts at numbers[i] - pattern
        int[] starts = new int[n];
        for (int i = 0; i < n; i++) {
            int pattern = Math.min(i, n - 1 - i);
            starts[i] = numbers[i] - pattern;
        }
        Arrays.sort(starts);   // equal starts now sit side by side

        int keep = 0;          // the longest run of equal starts
        int run = 0;           // the length of the run that ends at starts[i]
        for (int i = 0; i < n; i++) {
            if (i > 0 && starts[i] == starts[i - 1]) run++;   // the same start as the one before: the run grows
            else run = 1;                                     // a new start begins a new run
            keep = Math.max(keep, run);
        }

        System.out.println(n - keep);
    }
}
