// Brute force: check every pair of positions i < j and count the ones with numbers[i] > numbers[j].
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long[] numbers = new long[n];
        for (int i = 0; i < n; i++) {
            numbers[i] = sc.nextLong();
        }

        long inversions = 0;                  // long: the count can pass 2 * 10^9
        for (int i = 0; i < n; i++) {         // i = position of the left number
            for (int j = i + 1; j < n; j++) { // j = every later position
                if (numbers[i] > numbers[j]) inversions++;   // a bigger number stands before a smaller one
            }
        }
        System.out.println(inversions);
    }
}
