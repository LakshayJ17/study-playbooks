// Brute force: start a chain at every position and try every valid next neighbour, with nothing saved.
import java.util.*;

public class Main {
    static int n;
    static long[] numbers;

    // right may come right after left: strictly bigger, and the bitwise rule holds
    static boolean canFollow(long left, long right) {
        return left < right && (left & right) * 2 < (left | right);
    }

    // try every valid next neighbour j and go deeper; every valid chain from i is walked one by one
    static int longestFrom(int i) {
        int result = 1;                       // numbers[i] alone is a chain
        for (int j = i + 1; j < n; j++) {
            if (canFollow(numbers[i], numbers[j])) result = Math.max(result, 1 + longestFrom(j));
        }
        return result;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        n = sc.nextInt();                     // how many numbers
        numbers = new long[n];
        for (int i = 0; i < n; i++) numbers[i] = sc.nextLong();

        int best = 0;
        for (int i = 0; i < n; i++) best = Math.max(best, longestFrom(i));   // a chain can start anywhere
        System.out.println(best);
    }
}
