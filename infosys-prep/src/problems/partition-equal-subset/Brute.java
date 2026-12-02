// Brute force: try every way to put each number into group A or group B
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                 // n = how many numbers
        int[] numbers = new int[n];
        for (int i = 0; i < n; i++) {
            numbers[i] = sc.nextInt();
        }

        int total = 0;
        for (int number : numbers) total += number;
        // split runs over all 2^n splits: bit i of split is 1 when numbers[i] goes to group A
        for (long split = 0; split < (1L << n); split++) {
            int groupA = 0;
            for (int i = 0; i < n; i++) {
                if (((split >> i) & 1) == 1) groupA += numbers[i];
            }
            if (2 * groupA == total) {        // group B holds the rest, total - groupA, so both are equal
                System.out.println("Yes");
                return;
            }
        }
        System.out.println("No");             // no split worked
    }
}
