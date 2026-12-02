// Brute force: walk from the left and stop at the first number equal to the target.
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long target = sc.nextLong();
        long[] numbers = new long[n];
        for (int i = 0; i < n; i++) {
            numbers[i] = sc.nextLong();
        }

        int first = -1;                  // stays -1 if the target never shows up
        for (int i = 0; i < n; i++) {    // i = position, walking from the left
            if (numbers[i] == target) {
                first = i;               // the first match from the left is the first occurrence
                break;
            }
        }
        System.out.println(first);
    }
}
