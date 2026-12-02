import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                  // how many numbers
        long[] numbers = new long[n];
        for (int i = 0; i < n; i++) {
            numbers[i] = sc.nextLong();
        }

        long evenSum = 0;   // the total at positions 0, 2, 4, ...
        long oddSum = 0;    // the total at positions 1, 3, 5, ...  (long: the totals can pass 2 * 10^9)
        for (int i = 0; i < n; i++) {
            if (i % 2 == 0) evenSum += numbers[i];   // remainder 0 when divided by 2: an even position
            else oddSum += numbers[i];
        }
        System.out.println(evenSum - oddSum);
    }
}
