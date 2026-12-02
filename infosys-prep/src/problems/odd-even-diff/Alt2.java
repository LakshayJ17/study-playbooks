import java.util.*;

public class Main {
    // Another way: no % test. Jump straight to the even positions (step 2 from 0), then to the odd ones (step 2 from 1).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                  // how many numbers
        long[] numbers = new long[n];
        for (int i = 0; i < n; i++) {
            numbers[i] = sc.nextLong();
        }

        long evenSum = 0;                      // long: the totals can pass 2 * 10^9
        for (int i = 0; i < n; i += 2) {       // i = 0, 2, 4, ...
            evenSum += numbers[i];
        }

        long oddSum = 0;
        for (int i = 1; i < n; i += 2) {       // i = 1, 3, 5, ...
            oddSum += numbers[i];
        }

        System.out.println(evenSum - oddSum);
    }
}
