import java.util.*;

public class Main {
    // Another way: one running total. Add at even positions, subtract at odd ones (the sign flips every step).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                  // how many numbers
        long[] numbers = new long[n];
        for (int i = 0; i < n; i++) {
            numbers[i] = sc.nextLong();
        }

        long difference = 0;   // evenSum - oddSum, kept in one total (long: it can pass 2 * 10^9)
        int sign = 1;          // +1 at even positions (0, 2, 4, ...), -1 at odd positions (1, 3, 5, ...)
        for (long number : numbers) {
            difference += sign * number;
            sign = -sign;      // the next position is the other kind (even <-> odd)
        }
        System.out.println(difference);
    }
}
